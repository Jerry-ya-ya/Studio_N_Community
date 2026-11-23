import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'home',
    loadChildren: () => import('../pages/public/home/home.module').then(module => module.HomeModule)
  },
  {
    path: 'aboutwebsite',
    loadChildren: () => import('../pages/public/aboutwebsite/aboutwebsite.module').then(module => module.AboutwebsiteModule)
  },
  {
    path: 'tutorial',
    loadChildren: () => import('../pages/public/tutorial/tutorial.module').then(module => module.TutorialModule)
  },
  {
    path: 'update',
    loadChildren: () => import('../pages/public/update/update.module').then(module => module.UpdateModule)
  },
  {
    path: 'math-knowledge',
    loadChildren: () => import('../pages/public/math-knowledge/math-knowledge.module').then(module => module.MathKnowledgeModule)
  },
  { path: '**', redirectTo: 'home' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
