import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {ColudComponent } from './colud.component';

const routes: Routes = [{ path: '', component:ColudComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ColudRoutingModule { }
