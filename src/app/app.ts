import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { FooterPage } from './component/page-footer/footer-page';
import { Header } from './component/navigation/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FooterPage,Header],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-web');
}
