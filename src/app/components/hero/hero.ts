import { Component, Inject, PLATFORM_ID, AfterViewInit } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero implements AfterViewInit {

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  async ngAfterViewInit(): Promise<void> {

    if (isPlatformBrowser(this.platformId)) {

      const Typed = (await import('typed.js')).default;

      new Typed('#typing', {
        strings: [
          '.NET Full Stack Developer',
          'ASP.NET Core Developer',
          'Web API Developer',
          'Backend Developer'
        ],
        typeSpeed: 80,
        backSpeed: 50,
        backDelay: 1500,
        loop: true
      });

    }

  }
}