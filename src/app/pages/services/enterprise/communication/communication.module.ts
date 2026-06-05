import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CommunicationRoutingModule } from './communication-routing.module';
import { ReactiveFormsModule } from '@angular/forms';
import { FooterModule } from 'src/app/module/footer/footer.module';
import { CommunicationComponent } from './communication.component';
import { SharedModule } from 'src/app/services/shared.module';

@NgModule({
  declarations: [
    CommunicationComponent
  ],
  imports: [
    CommonModule,
    CommunicationRoutingModule,
    ReactiveFormsModule,
    FooterModule,
    SharedModule
  ],
  providers: [],
})
export class CommunicationModule { }
