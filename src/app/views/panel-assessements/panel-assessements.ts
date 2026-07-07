import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PanelModule } from 'primeng/panel';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-panel-assessements',
  imports: [
    InputTextModule,
    PanelModule,
    ButtonModule,
    CardModule,
    TableModule,
    CommonModule,
  ],
  templateUrl: './panel-assessements.html',
  styleUrl: './panel-assessements.scss',
})
export class PanelAssessements {
  menu = [
    {label: 'Total de avaliações', icon: 'pi pi-clipboard', count: 32, description:'Neste ciclo' },
    {label: 'Concluídas', "icon": '', count: 18, description:'56.3% do total' },
    {label: 'Em Andamento', icon: '', count: 9, description:'28.1% do total' },
    {label: 'Pendentes', icon: '', count: 5, description:'15.6% do total' }
  ]

  assessements = [
    {
      name:'Avaliação 1 Tri',
      assessedName:'José Dev',
      startDate: new Date(),
      endDate: new Date(),
      assessorName: 'João Lead', 
      status: 'Concluída',
      rating: 8.7
    },
    {
      name:'Avaliação 2 Tri',
      assessedName:'José Dev',
      startDate: new Date(),
      endDate: new Date(),
      assessorName: 'João Lead', 
      status: 'Em andamento',
      rating: 8.7
    },
    {
      name:'Avaliação 3 Tri',
      assessedName:'José Dev',
      startDate: new Date(),
      endDate: new Date(),
      assessorName: 'João Lead', 
      status: 'Pendente',
      rating: 8.7
    },
  ]
}
