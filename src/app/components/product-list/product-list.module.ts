import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ProductListComponent } from './product-list.component';
import { SharedModule } from '../shared.module';

const routes: Routes = [
  { path: ':id', component: ProductListComponent }
];

@NgModule({
  declarations: [ProductListComponent],
  imports: [CommonModule, SharedModule, RouterModule.forChild(routes)],
})
export class ProductListModule {}
