import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'colors',
    loadChildren: () => import('./pages/colors/colors.module').then( m => m.ColorsPageModule)
  },
  {
    path: 'abc',
    loadChildren: () => import('./pages/abc/abc.module').then( m => m.AbcPageModule)
  },
  {
    path: 'numbers',
    loadChildren: () => import('./pages/numbers/numbers.module').then( m => m.NumbersPageModule)
  },
  {
    path: 'animals',
    loadChildren: () => import('./pages/animals/animals.module').then( m => m.AnimalsPageModule)
  },
  {
    path: 'food',
    loadChildren: () => import('./pages/food/food.module').then( m => m.FoodPageModule)
  },
  {
    path: 'settings',
    loadChildren: () => import('./pages/settings/settings.module').then( m => m.SettingsPageModule)
  },
  {
    path: 'image-test',
    loadChildren: () => import('./pages/image-test/image-test.module').then( m => m.ImageTestPageModule)
  },
  {
    path: 'diagnostico-imagenes',
    loadChildren: () => import('./pages/diagnostico-imagenes/diagnostico-imagenes.module').then( m => m.DiagnosticoImagenesPageModule)
  },  {
    path: 'privacy-policy',
    loadChildren: () => import('./pages/privacy-policy/privacy-policy.module').then( m => m.PrivacyPolicyPageModule)
  },

];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
