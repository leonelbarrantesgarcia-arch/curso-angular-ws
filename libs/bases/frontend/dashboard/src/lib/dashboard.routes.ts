import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';

export const dashboardRoutes: Routes = [
  {
    path: '',
    component: Dashboard,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/counter/counter-page.component').then(
            (page) => page.CounterPageComponent,
          ),
      },
      {
        path: 'hero',
        loadComponent: () =>
          import('./pages/hero/hero-page.component').then(
            (page) => page.HeroPageComponent,
          ),
      },
      {
        path: 'dragonball',
        loadComponent: () =>
          import('./pages/dragonball/dragonball-page.component').then(
            (page) => page.DragonballPageComponent,
          ),
      },
      {
        path: 'dragonball-super',
        loadComponent: () =>
          import(
            './pages/dragonball-super/dragonball-super-page.component'
          ).then((page) => page.DragonballSuperPageComponent),
      },
      {
        path: '**',
        redirectTo: '',
      },
    ],
  },
];
