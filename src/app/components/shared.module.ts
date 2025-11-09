import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchComponent } from '../components/search/search.component';
import { CartStatusComponent } from '../components/cart-status/cart-status.component';
import { LoginStatusComponent } from '../components/login-status/login-status.component';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ChatbotComponent } from './chatbot/chatbot.component';

@NgModule({
  declarations: [
    SearchComponent,
    CartStatusComponent,
    LoginStatusComponent,
    ChatbotComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule
  ],
  exports: [
    SearchComponent,
    CartStatusComponent,
    LoginStatusComponent,
    ChatbotComponent,
  ]
})
export class SharedModule { }
