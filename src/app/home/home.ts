
import {
  AfterViewInit,
  Component,
  OnDestroy
} from '@angular/core';

import { WOW } from 'wowjs';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements AfterViewInit, OnDestroy {

  private wow!: WOW;

  ngAfterViewInit(): void {
    this.wow = new WOW({
      boxClass: 'wow',
      animateClass: 'animate__animated',
      offset: 80,
      mobile: true,
      live: false
    });

    this.wow.init();
  }

  ngOnDestroy(): void {
    this.wow?.stop();
  }
}
