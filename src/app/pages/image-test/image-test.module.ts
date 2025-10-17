import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ImageTestPageRoutingModule } from './image-test-routing.module';

import { ImageTestPage } from './image-test.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ImageTestPageRoutingModule
  ],
  declarations: [ImageTestPage]
})
export class ImageTestPageModule {}
