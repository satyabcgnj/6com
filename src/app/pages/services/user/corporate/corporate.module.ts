import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CorporateRoutingModule } from './corporate-routing.module';
import { ReactiveFormsModule } from '@angular/forms';
import { FooterModule } from 'src/app/module/footer/footer.module';
import { CorporateComponent } from './corporate.component';
import { SharedModule } from 'src/app/services/shared.module';

@NgModule({
  declarations: [
    CorporateComponent
  ],
  imports: [
    CommonModule,
    CorporateRoutingModule,
    ReactiveFormsModule,
    FooterModule,
    SharedModule
  ],
  providers: [],
})
export class CorporateModule { }
