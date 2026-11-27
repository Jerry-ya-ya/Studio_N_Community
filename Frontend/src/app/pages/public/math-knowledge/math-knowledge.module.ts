import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { MathKnowledgeRoutingModule } from './math-knowledge-routing.module';
import { MathKnowledgeComponent } from './math-knowledge.component';

@NgModule({
  declarations: [MathKnowledgeComponent],
  imports: [CommonModule, TranslatePipe, MathKnowledgeRoutingModule]
})
export class MathKnowledgeModule {}
