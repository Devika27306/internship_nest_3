import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./navbar/navbar";
import { Footer } from "./footer/footer";
import { About } from "./Pages/about/about";
import { Services } from "./Pages/services/services";
import { Contact } from "./Pages/contact/contact";
import { Interex } from './interex/interex';

@Component({
  selector: 'app-root',
  imports: [Navbar,Interex,RouterOutlet,Footer,],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angularproject');
}
