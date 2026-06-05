import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { StrategicRoutingModule } from './strategic-routing.module';
import { ReactiveFormsModule } from '@angular/forms';
import { FooterModule } from 'src/app/module/footer/footer.module';
import { StrategicComponent } from './strategic.component';
import { SharedModule } from 'src/app/services/shared.module';

@NgModule({
  declarations: [
    StrategicComponent
  ],
  imports: [
    CommonModule,
    StrategicRoutingModule,
    ReactiveFormsModule,
    FooterModule,
    SharedModule
  ],
  providers: [],
})
export class StrategicModule { }
