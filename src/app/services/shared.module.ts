import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TextSplitScrollDirective } from './scroll-animate.directive';


@NgModule({
  declarations: [
    TextSplitScrollDirective,
  ],
  imports: [
    CommonModule
  ],
  exports: [
    TextSplitScrollDirective,
  ]
})
export class SharedModule {}