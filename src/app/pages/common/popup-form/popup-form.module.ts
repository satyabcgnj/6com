import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PopupFormComponent } from './popup-form.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ModalModule } from 'ngx-bootstrap/modal';

@NgModule({
  declarations: [
    PopupFormComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    ModalModule.forRoot(),
  ],
  providers: [],
  exports: [PopupFormComponent]
})
export class PopupFormModule { }
