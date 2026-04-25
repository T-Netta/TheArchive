import 'zone.js'; 
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component'; // Point to the real file

bootstrapApplication(AppComponent, appConfig) // Use AppComponent, not App
  .catch((err) => console.error(err));