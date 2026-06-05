import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BlogDetailsRoutingModule } from './blog-details-routing.module';
import { BlogDetailsComponent } from './blog-details.component';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/services/shared.module';

@NgModule({
  declarations: [
    BlogDetailsComponent,
  ],
  imports: [
    CommonModule,
    BlogDetailsRoutingModule,
    ReactiveFormsModule,
    SharedModule
  ],
  providers: [],
})
export class BlogDetailsModule { }
