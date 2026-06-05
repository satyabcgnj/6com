import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MvpRoutingModule } from './mvp-routing.module';
import { ReactiveFormsModule } from '@angular/forms';
import { FooterModule } from 'src/app/module/footer/footer.module';
import { MvpComponent } from './mvp.component';
import { SharedModule } from 'src/app/services/shared.module';

@NgModule({
  declarations: [
    MvpComponent
  ],
  imports: [
    CommonModule,
    MvpRoutingModule,
    ReactiveFormsModule,
    FooterModule,
    SharedModule
  ],
  providers: [],
})
export class MvpModule { }
