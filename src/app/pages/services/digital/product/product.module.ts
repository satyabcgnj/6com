import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductRoutingModule } from './product-routing.module';
import { ReactiveFormsModule } from '@angular/forms';
import { FooterModule } from 'src/app/module/footer/footer.module';
import { ProductComponent } from './product.component';
import { SharedModule } from 'src/app/services/shared.module';

@NgModule({
  declarations: [
    ProductComponent
  ],
  imports: [
    CommonModule,
    ProductRoutingModule,
    ReactiveFormsModule,
    FooterModule,
    SharedModule
  ],
  providers: [],
})
export class ProductModule { }
