import { describe, expect, it } from 'vitest';

import { layoutMathGraph } from './math-graph-layout';
import { MathGraphTraversalService } from './math-graph-traversal.service';
import { MathKnowledgeDataset } from './math-knowledge.models';

describe('math graph hierarchy', () => {
  const dataset: MathKnowledgeDataset = {
    version: 1,
    defaultCenter: 'derivative',
    nodes: [
      'field-axiom', 'order-axiom', 'field-property', 'order-property',
      'function', 'limit', 'continuity', 'derivative', 'application',
    ].map(id => ({
      id, title: id, category: 'test', definition: '', latex: '',
      simpleExplanation: '', symbolDefinitions: [],
    })),
    edges: [
      ['field-axiom', 'field-property'], ['order-axiom', 'order-property'],
      ['field-property', 'function'], ['order-property', 'function'],
      ['function', 'limit'], ['limit', 'continuity'], ['limit', 'derivative'],
      ['continuity', 'derivative'], ['derivative', 'application'],
    ].map(([source, target]) => ({ id: `${source}-${target}`, source, target, relation: '' })),
  };
  const traversal = new MathGraphTraversalService();

  it('keeps both axiom roots on the bottom row and every edge pointing upward', () => {
    const graph = traversal.createLocalGraph(dataset, 'derivative', 6, 2);
    const positions = layoutMathGraph(graph);

    expect(positions.get('field-axiom')!.y).toBe(0);
    expect(positions.get('order-axiom')!.y).toBe(0);
    for (const edge of graph.edges) {
      expect(positions.get(edge.source)!.y).toBeGreaterThan(positions.get(edge.target)!.y);
    }
    // The shortcut from limit to derivative must not flatten continuity.
    expect(positions.get('continuity')!.y).toBeGreaterThan(positions.get('derivative')!.y);
    for (const [id, position] of positions) {
      for (const [otherId, other] of positions) {
        if (id !== otherId && position.y === other.y) {
          expect(Math.abs(position.x - other.x)).toBeGreaterThanOrEqual(180);
        }
      }
    }
  });

  it('retains the hierarchy when refocusing or changing depth, including a single node', () => {
    for (const center of dataset.nodes) {
      for (const depth of [0, 1, 6]) {
        const graph = traversal.createLocalGraph(dataset, center.id, depth, depth);
        const positions = layoutMathGraph(graph);
        expect(positions.size).toBe(graph.nodes.length);
        for (const edge of graph.edges) {
          expect(positions.get(edge.source)!.y).toBeGreaterThan(positions.get(edge.target)!.y);
        }
        if (depth === 0) {
          expect(positions.get(center.id)).toEqual({ x: 0, y: 0 });
        }
      }
    }
  });

  it('produces stable positions regardless of node and edge input order', () => {
    const graph = traversal.createLocalGraph(dataset, 'derivative', 6, 2);
    const positions = layoutMathGraph(graph);
    const reordered = layoutMathGraph({ ...graph, nodes: [...graph.nodes].reverse(), edges: [...graph.edges].reverse() });
    for (const [id, position] of positions) {
      expect(reordered.get(id)).toEqual(position);
    }
  });
});
