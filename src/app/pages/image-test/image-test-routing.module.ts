import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ImageTestPage } from './image-test.page';

const routes: Routes = [
  {
    path: '',
    component: ImageTestPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ImageTestPageRoutingModule {}
