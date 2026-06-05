import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {StrategicComponent } from './strategic.component';

const routes: Routes = [{ path: '', component:StrategicComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class StrategicRoutingModule { }
