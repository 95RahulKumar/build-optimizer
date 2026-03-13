import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Contact } from './components/contact/contact';
import { environment } from '../environments/environment';
declare const ENABLE_CONTACT: boolean;
export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('../app/components/home/home').then((m) => m.Home),
  },
  //   {
  //     path: 'contact',
  //     loadComponent: () => import('../app/components/contact/contact').then((m) => m.Contact),
  //   },
  ...(ENABLE_CONTACT
    ? [
        {
          path: 'contact',
          loadComponent: () => import('../app/components/contact/contact').then((m) => m.Contact),
        },
      ]
    : []),
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full',
  },
];
