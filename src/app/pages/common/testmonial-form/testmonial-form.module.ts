import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TestmonialFormComponent } from './testmonial-form.component';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/services/shared.module';

@NgModule({
  declarations: [
    TestmonialFormComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SharedModule
  ],
  providers: [],
  exports: [TestmonialFormComponent]
})
export class TestmonialFormModule { }
