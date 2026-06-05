import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AgileRoutingModule } from './agile-routing.module';
import { ReactiveFormsModule } from '@angular/forms';
import { FooterModule } from 'src/app/module/footer/footer.module';
import { AgileComponent } from './agile.component';
import { SharedModule } from 'src/app/services/shared.module';

@NgModule({
  declarations: [
    AgileComponent
  ],
  imports: [
    CommonModule,
    AgileRoutingModule,
    ReactiveFormsModule,
    FooterModule,
    SharedModule
  ],
  providers: [],
})
export class AgileModule { }
