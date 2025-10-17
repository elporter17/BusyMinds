import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DiagnosticoImagenesPageRoutingModule } from './diagnostico-imagenes-routing.module';

import { DiagnosticoImagenesPage } from './diagnostico-imagenes.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DiagnosticoImagenesPageRoutingModule
  ],
  declarations: [DiagnosticoImagenesPage]
})
export class DiagnosticoImagenesPageModule {}
