import { Position } from 'cytoscape';

import { LocalMathGraph } from './math-knowledge.models';

/** Lay out prerequisites below their descendants, including shared prerequisites. */
export function layoutMathGraph(graph: LocalMathGraph): Map<string, Position> {
  const parents = new Map(graph.nodes.map(node => [node.id, [] as string[]]));
  const children = new Map(graph.nodes.map(node => [node.id, [] as string[]]));
  for (const edge of graph.edges) {
    if (parents.has(edge.target) && children.has(edge.source)) {
      parents.get(edge.target)!.push(edge.source);
      children.get(edge.source)!.push(edge.target);
    }
  }

  const remaining = new Map([...parents].map(([id, ids]) => [id, ids.length]));
  const ranks = new Map(graph.nodes.map(node => [node.id, 0]));
  const queue = graph.nodes.filter(node => remaining.get(node.id) === 0).map(node => node.id);
  // Longest paths matter here: a shortcut edge must not put a prerequisite
  // on the same row as its descendant, as shortest traversal depths can do.
  for (let index = 0; index < queue.length; index += 1) {
    const id = queue[index];
    for (const child of children.get(id)!) {
      ranks.set(child, Math.max(ranks.get(child)!, ranks.get(id)! + 1));
      remaining.set(child, remaining.get(child)! - 1);
      if (remaining.get(child) === 0) {
        queue.push(child);
      }
    }
  }

  const layers = new Map<number, string[]>();
  for (const node of graph.nodes) {
    const rank = ranks.get(node.id)!;
    const layer = layers.get(rank) ?? [];
    layer.push(node.id);
    layers.set(rank, layer);
  }

  const positions = new Map<string, Position>();
  const average = (values: number[]): number =>
    values.reduce((sum, value) => sum + value, 0) / values.length;
  const orderedLayers = [...layers].sort(([a], [b]) => a - b);
  for (const [rank, layer] of orderedLayers) {
    // Keep siblings grouped under their parents instead of using dataset order.
    const parentX = (id: string): number => {
      const values = parents.get(id)!.flatMap(parent =>
        positions.has(parent) ? [positions.get(parent)!.x] : []);
      return values.length ? average(values) : 0;
    };
    layer.sort((a, b) => parentX(a) - parentX(b) || a.localeCompare(b));
    layer.forEach((id, index) => positions.set(id, {
      x: (index - (layer.length - 1) / 2) * 180,
      y: rank === 0 ? 0 : -rank * 220,
    }));
  }

  // Center ancestors beneath their children while keeping every row separated.
  for (const [, layer] of [...orderedLayers].reverse()) {
    const desired = layer.map(id => {
      const descendants = children.get(id)!;
      return descendants.length
        ? average(descendants.map(child => positions.get(child)!.x))
        : positions.get(id)!.x;
    });
    const placed: number[] = [];
    desired.forEach((x, index) => placed.push(index ? Math.max(x, placed[index - 1] + 180) : x));
    const offset = average(desired) - average(placed);
    layer.forEach((id, index) => positions.get(id)!.x = placed[index] + offset);
  }

  return positions;
}
