import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DiagnosticoImagenesPage } from './diagnostico-imagenes.page';

const routes: Routes = [
  {
    path: '',
    component: DiagnosticoImagenesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DiagnosticoImagenesPageRoutingModule {}
