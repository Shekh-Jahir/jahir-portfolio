import { Component, signal } from '@angular/core';

import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { Contact } from './components/contact/contact';
import { About } from './components/about/about';
import { Skills } from './components/skills/skills';
import { Projects } from './components/projects/projects';
import { Services } from './components/services/services';
import { Footer } from './components/footer/footer';


@Component({
  selector: 'app-root',
  imports: [ Navbar,
           Hero, About, Skills,Services, Projects, Contact,Footer
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('jahir-portfolio');
}
