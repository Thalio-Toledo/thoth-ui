import { Routes } from '@angular/router';
import { Dashboard } from './views/dashboard/dashboard';
import { PanelMetricas } from './views/panel-metricas/panel-metricas';
import { PanelAssessements } from './views/panel-assessements/panel-assessements';
import { PanelDevelopers } from './views/panel-developers/panel-developers';

export const routes: Routes = [
  {
    path:'',
    redirectTo:'dashboard',
    pathMatch: 'full'
  },
  {
    path:'dashboard',
    component: Dashboard,
    children: [
    {
      path:'metrics',
      component: PanelMetricas
    },
    {
      path:'assessements',
      component: PanelAssessements
    },
    {
      path:'developers',
      component: PanelDevelopers
    },
  ]
  },
  
];
