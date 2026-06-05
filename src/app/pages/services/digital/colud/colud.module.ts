import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ColudRoutingModule } from './colud-routing.module';
import { ReactiveFormsModule } from '@angular/forms';
import { FooterModule } from 'src/app/module/footer/footer.module';
import { ColudComponent } from './colud.component';
import { SharedModule } from 'src/app/services/shared.module';

@NgModule({
  declarations: [
    ColudComponent
  ],
  imports: [
    CommonModule,
    ColudRoutingModule,
    ReactiveFormsModule,
    FooterModule,
    SharedModule
  ],
  providers: [],
})
export class ColudModule { }
