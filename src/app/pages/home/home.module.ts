import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeRoutingModule } from './home-routing.module';
import { HomeComponent } from './home.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ModalModule } from 'ngx-bootstrap/modal';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { TestmonialFormModule } from '../common/testmonial-form/testmonial-form.module';
import { SharedModule } from 'src/app/services/shared.module';
import { CaseStudiesFormModule } from '../common/case-studies/case-studies-form.module';

@NgModule({
  declarations: [
    HomeComponent,
  ],
  imports: [
    CommonModule,
    HomeRoutingModule,
    ReactiveFormsModule,
    CarouselModule,
    ModalModule.forRoot(),
    TestmonialFormModule,
    SharedModule,
    CaseStudiesFormModule
  ],
  providers: [],
})
export class HomeModule { }
