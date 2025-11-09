/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, Inject, OnInit, OnDestroy } from '@angular/core';
import { OKTA_AUTH } from '@okta/okta-angular';
import { OktaAuth } from '@okta/okta-auth-js';
import OktaSignIn from '@okta/okta-signin-widget';
import myAppConfig from '../../config/my-app-config';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'] 
})
export class LoginComponent implements OnInit, OnDestroy {

  private oktaSignin: any;

  constructor(@Inject(OKTA_AUTH) private oktaAuth: OktaAuth) {
    this.oktaSignin = new OktaSignIn({
      logo: 'assets/images/Logo_ss.png',
      baseUrl: myAppConfig.oidc.issuer.split('/oauth2')[0],
      clientId: myAppConfig.oidc.clientId,
      redirectUri: myAppConfig.oidc.redirectUri,
      authParams: {
        pkce: true,
        issuer: myAppConfig.oidc.issuer,
        scopes: myAppConfig.oidc.scopes
      },
      features: {
        registration: true, // enable sign-up if needed
      },
      i18n: {
        en: {
          'primaryauth.title': 'Sign In to ఇలా... ✨'
        }
      }
    });
  }

ngOnInit(): void {
  this.oktaSignin.remove();
  this.oktaSignin.renderEl(
    { el: '#okta-sign-in-widget' },
    (response: any) => {
      if (response.status === 'SUCCESS') {
        this.oktaAuth.signInWithRedirect();
      }
    },
    (error: any) => { throw error; }
  );
}


  ngOnDestroy(): void {
    // ✅ Ensure widget is completely removed when modal or component closes
    this.oktaSignin.remove();
  }
}
