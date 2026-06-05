import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {AgileComponent } from './agile.component';

const routes: Routes = [{ path: '', component:AgileComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AgileRoutingModule { }
