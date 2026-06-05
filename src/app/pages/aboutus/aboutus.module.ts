import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AboutusRoutingModule } from './aboutus-routing.module';
import { AboutusComponent } from './aboutus.component';
import { ReactiveFormsModule } from '@angular/forms';
import { TestmonialFormModule } from '../common/testmonial-form/testmonial-form.module';
import { SharedModule } from 'src/app/services/shared.module';

@NgModule({
  declarations: [
    AboutusComponent
  ],
  imports: [
    CommonModule,
    AboutusRoutingModule,
    ReactiveFormsModule,
    TestmonialFormModule,
    SharedModule
  ],
  providers: [],
})
export class AboutusModule { }
