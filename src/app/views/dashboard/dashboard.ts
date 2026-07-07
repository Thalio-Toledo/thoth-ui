import { Component, signal } from '@angular/core';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { MenuItem } from 'primeng/api';
import { PanelMetricas } from "../panel-metricas/panel-metricas";
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';


@Component({
  selector: 'app-panel',
  imports: [ BreadcrumbModule, RouterModule, PanelMetricas, ButtonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
   collapsed = false;

  toggleMenu() {
    this.collapsed = !this.collapsed
  }

  home = { icon: 'pi pi-home', routerLink: '/dashboard' };

  menu = [
  {icon:'pi pi-home', label:'Dashboard', routerLink: '/dashboard', visible: false },
  {icon:'pi pi-clipboard', label: 'Avaliações', routerLink: '/dashboard/assessements', visible: false },
  {icon:'pi pi-users',label: 'Desenvolvedores', routerLink: '/dashboard/developers', visible: false },
  {icon:'pi pi-bullseye',label: 'Metas', routerLink: '/dashboard/metrics', visible: false },
  {icon:'pi pi-sliders-h',label: 'Métricas Personalizadas', routerLink: '/dashboard/agrupamentos', visible: false },
  {icon:'pi pi-comments',label: 'Feedbacks', routerLink: '/dashboard/agrupamentos', visible: false },
  {icon:'pi pi-chart-bar',label: 'Relatórios', routerLink: '/dashboard/agrupamentos', visible: false },
  {icon:'pi pi-cog',label: 'Configurações', routerLink: '/dashboard/agrupamentos', visible: false },
] as MenuItem[]

}
