import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CaseStudiesFormComponent } from './case-studies-form.component';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/services/shared.module';

@NgModule({
  declarations: [
    CaseStudiesFormComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SharedModule
  ],
  providers: [],
  exports: [CaseStudiesFormComponent]
})
export class CaseStudiesFormModule { }
