import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { RadioButtonModule } from 'primeng/radiobutton';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { SelectModule } from 'primeng/select';



interface Metrica {
  id: number;
  nome: string;
  descricao: string;
  icon: string;
  iconBg: string;
  tipo: string;
  tipoSeverity: 'secondary' | 'info' | 'success' | 'warning' | 'danger' | undefined;
  peso: number;
  periodicidade: string;
  origem: string;
  origemClass: string;
  ativa: boolean;
}

@Component({
  selector: 'app-panel-metricas',
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    CardModule,
    TableModule,
    TagModule,
    AvatarModule,
    TooltipModule,
    InputTextModule,
    RadioButtonModule,
    SelectModule,
    ReactiveFormsModule 

  ],
  templateUrl: './panel-metricas.html',
  styleUrl: './panel-metricas.scss',
})
export class PanelMetricas {
  constructor(private fb: FormBuilder){
    this.form = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      metricType: ['', Validators.required],
      weight: ['', Validators.required],
      source:['', Validators.required],
      periodicity:['', Validators.required],
      rule:['', Validators.required],
    })
  }
  metricas: Metrica[] = [];
  previewCalculo: any[] = [];
  form!: FormGroup
  
  tiposAvaliacao = [
    { label: 'Nota (0-10)', value: 'nota' },
    { label: 'Percentual', value: 'percentual' },
    { label: 'Quantidade', value: 'quantidade' }
  ];

  periodicidades = [
    { label: 'Mensal', value: 'mensal' },
    { label: 'Sprint', value: 'sprint' },
    { label: 'Anual', value: 'anual' }
  ];

  sources = [
    { label: 'Manual (Gestor)', value: 0 },
    { label: 'Automática', value: 1 },
    { label: 'Híbrida', value: 2 }
  ];

  novaMetricaOrigem: string = 'hibrida';
  novaMetricaAtiva: boolean = true;

  ngOnInit() {

    this.metricas = [
      {
        id: 1,
        nome: 'Qualidade de Código',
        descricao: 'Avalia a qualidade técnica do código entregue em PRs',
        icon: 'pi-code',
        iconBg: 'bg-indigo-600',
        tipo: 'Nota (0-10)',
        tipoSeverity: 'secondary',
        peso: 30,
        periodicidade: 'Mensal',
        origem: 'Híbrida',
        origemClass: 'origem-hibrida',
        ativa: true
      },
      {
        id: 2,
        nome: 'Pontualidade nas Entregas',
        descricao: 'Avalia o cumprimento de prazos das tarefas e histórias',
        icon: 'pi-calendar',
        iconBg: 'bg-blue-500',
        tipo: 'Percentual',
        tipoSeverity: 'info',
        peso: 20,
        periodicidade: 'Sprint',
        origem: 'Automática',
        origemClass: 'origem-automatica',
        ativa: true
      },
      {
        id: 3,
        nome: 'Colaboração em PRs',
        descricao: 'Avalia participação e qualidade das revisões de código',
        icon: 'pi-users',
        iconBg: 'bg-emerald-500',
        tipo: 'Quantidade',
        tipoSeverity: 'success',
        peso: 20,
        periodicidade: 'Sprint',
        origem: 'Automática',
        origemClass: 'origem-automatica',
        ativa: true
      },
      {
        id: 4,
        nome: 'Comunicação e Proatividade',
        descricao: 'Avalia clareza na comunicação e iniciativa no time',
        icon: 'pi-comment',
        iconBg: 'bg-amber-500',
        tipo: 'Nota (0-10)',
        tipoSeverity: 'secondary',
        peso: 20,
        periodicidade: 'Mensal',
        origem: 'Manual',
        origemClass: 'origem-manual',
        ativa: true
      },
      {
        id: 5,
        nome: 'Retrabalho / Bugs',
        descricao: 'Quantidade de bugs reabertos ou retrabalho necessário',
        icon: 'pi-exclamation-triangle',
        iconBg: 'bg-rose-500',
        tipo: 'Quantidade',
        tipoSeverity: 'success',
        peso: 10,
        periodicidade: 'Mensal',
        origem: 'Automática',
        origemClass: 'origem-automatica',
        ativa: true
      }
    ];

    this.previewCalculo = [
      { nome: 'Qualidade de Código', nota: '8,5 / 10', pontos: 25.5, icon: 'pi-code', iconColor: 'text-indigo-600' },
      { nome: 'Pontualidade nas Entregas', nota: '90%', pontos: 18.0, icon: 'pi-calendar', iconColor: 'text-blue-500' },
      { nome: 'Colaboração em PRs', nota: '12 PRs', pontos: 16.0, icon: 'pi-users', iconColor: 'text-emerald-500' },
      { nome: 'Comunicação e Proatividade', nota: '7,5 / 10', pontos: 15.0, icon: 'pi-comment', iconColor: 'text-amber-500' },
      { nome: 'Retrabalho / Bugs', nota: '2', pontos: 5.0, icon: 'pi-exclamation-triangle', iconColor: 'text-rose-500' }
    ];
  }
}
