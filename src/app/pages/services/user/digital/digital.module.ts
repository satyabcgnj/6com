import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DigitalRoutingModule } from './digital-routing.module';
import { ReactiveFormsModule } from '@angular/forms';
import { FooterModule } from 'src/app/module/footer/footer.module';
import { DigitalComponent } from './digital.component';
import { SharedModule } from 'src/app/services/shared.module';

@NgModule({
  declarations: [
    DigitalComponent
  ],
  imports: [
    CommonModule,
    DigitalRoutingModule,
    ReactiveFormsModule,
    FooterModule,
    SharedModule
  ],
  providers: [],
})
export class DigitalModule { }
