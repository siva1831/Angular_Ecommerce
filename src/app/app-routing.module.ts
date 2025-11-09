import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { OrderHistoryComponent } from './components/order-history/order-history.component';
import { MembersPageComponent } from './components/members-page/members-page.component';
import { OktaCallbackComponent, OktaAuthGuard } from '@okta/okta-angular';
import { LoginComponent } from './components/login/login.component';
import { CheckoutComponent } from './components/checkout/checkout.component';
import { CartDeatilsComponent } from './components/cart-deatils/cart-deatils.component';
import { ProductDetailsComponent } from './components/product-details/product-details.component';
import { MainPageComponent } from './main-page/main-page.component';
import { Injector } from '@angular/core';
import { Router } from '@angular/router';
import { OktaAuth } from '@okta/okta-auth-js';
import myAppConfig from './config/my-app-config';
import { ProductListComponent } from './components/product-list/product-list.component';
import { SharedModule } from './components/shared.module';

const oktaConfig = myAppConfig.oidc;
const oktaAuth = new OktaAuth(oktaConfig);

// Redirect unauthenticated users to login page
function sendToLoginPage(oktaAuth: OktaAuth, injector: Injector) {
  const router = injector.get(Router);
  router.navigate(['/login']);
}

const routes: Routes = [
  { path: 'home', component: HomeComponent },
  {
    path: 'order-history',
    component: OrderHistoryComponent,
    canActivate: [OktaAuthGuard],
    data: { onAuthRequired: sendToLoginPage },
  },
  {
    path: 'members',
    component: MembersPageComponent,
    canActivate: [OktaAuthGuard],
    data: { onAuthRequired: sendToLoginPage },
  },
  { path: 'login/callback', component: OktaCallbackComponent },
  { path: 'login', component: LoginComponent },
  { path: 'main', component: MainPageComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'cart-details', component: CartDeatilsComponent },
  { path: 'products/:id', component: ProductDetailsComponent },
  {
  path: 'productslist',
  component: ProductListComponent
},


  // ✅ Lazy loaded Product List Module
{
  path: 'productslist',
  loadChildren: () =>
    import('./components/product-list/product-list.module').then(
      (m) => m.ProductListModule
    ),
},


  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: '**', redirectTo: '/home', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule,SharedModule,],
})
export class AppRoutingModule {}
