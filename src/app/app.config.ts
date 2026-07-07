import { ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideAnimationsAsync(),
    provideHttpClient(),
    providePrimeNG({
      theme: {
        preset: Aura,
        options: {
          darkModeSelector: '.my-app-dark'
        }
      },
      translation: {
          dayNames: ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", ";Sábado"],
          dayNamesShort: ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"],
          dayNamesMin: ["D", "S", "T", "Q", "Q", "S", "S"],
          monthNames: [
            "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
            "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
          ],
          monthNamesShort: [
            "jan", "fev", "mar", "abr", "mai", "jun",
            "jul", "ago", "set", "out", "nov", "dez"
          ],
          today: 'Hoje',
          clear: 'Limpar',
          dateFormat: 'dd/mm/yy',
          weekHeader: 'Sm'
          //translations
          }
    })
  ]
};


