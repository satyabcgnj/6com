import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ContactusRoutingModule } from './contactus-routing.module';
import { ContactusComponent } from './contactus.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ContactFormModule } from '../common/contact-form/contact-form.module';
import { SharedModule } from 'src/app/services/shared.module';

@NgModule({
  declarations: [
    ContactusComponent
  ],
  imports: [
    CommonModule,
    ContactusRoutingModule,
    ReactiveFormsModule,
    ContactFormModule,
    SharedModule
  ],
  providers: [],
})
export class ContactusModule { }
