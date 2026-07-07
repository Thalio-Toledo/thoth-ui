import { Component } from '@angular/core';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-panel-developers',
  imports: [ButtonModule, CardModule, AvatarModule],
  templateUrl: './panel-developers.html',
  styleUrl: './panel-developers.scss',
})
export class PanelDevelopers {
  developers = [
    {name: 'José Dev', role:'Full Stack Developer', Level:'Junior'},
    {name: 'João Dev', role:'Full Stack Developer', Level:'Mid-Level'},
    {name: 'Antônio Dev', role:'Full Stack Developer', Level:'Senior'},
    {name: 'Antônio Dev', role:'Full Stack Developer', Level:'Senior'},
    {name: 'Antônio Dev', role:'Full Stack Developer', Level:'Senior'},
  ]
}
