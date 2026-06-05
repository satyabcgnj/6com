import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ExperienceRoutingModule } from './experience-routing.module';
import { ReactiveFormsModule } from '@angular/forms';
import { FooterModule } from 'src/app/module/footer/footer.module';
import { ExperienceComponent } from './experience.component';
import { SharedModule } from 'src/app/services/shared.module';

@NgModule({
  declarations: [
    ExperienceComponent
  ],
  imports: [
    CommonModule,
    ExperienceRoutingModule,
    ReactiveFormsModule,
    FooterModule,
    SharedModule
  ],
  providers: [],
})
export class ExperienceModule { }
