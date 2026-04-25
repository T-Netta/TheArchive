import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet], // This tells Angular that app-login is allowed
  templateUrl: './app.html',
  styles: [] // Using a blank array so we don't need an external .css file
})
export class AppComponent {
  title = 'AuthSystem';
}