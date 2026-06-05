import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DedicatedRoutingModule } from './dedicated-routing.module';
import { ReactiveFormsModule } from '@angular/forms';
import { FooterModule } from 'src/app/module/footer/footer.module';
import { DedicatedComponent } from './dedicated.component';
import { SharedModule } from 'src/app/services/shared.module';

@NgModule({
  declarations: [
    DedicatedComponent
  ],
  imports: [
    CommonModule,
    DedicatedRoutingModule,
    ReactiveFormsModule,
    FooterModule,
    SharedModule
  ],
  providers: [],
})
export class DedicatedModule { }
