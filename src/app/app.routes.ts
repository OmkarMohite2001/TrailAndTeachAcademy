import { Routes } from '@angular/router';
import { MainLayout } from './layouts/main-layout/main-layout';
import { Home } from './features/home/home';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',component:Home
      },
       {
        path: 'courses',
        loadChildren: () =>
          import('./features/courses/courses-module')
            .then(m => m.CoursesModule)
      }
    ]
  },

  {
    path: 'auth',
    loadChildren: () =>
      import('./features/auth/auth-module')
        .then(m => m.AuthModule)
  },

  {
    path: '**',
    redirectTo: ''
  }
];
