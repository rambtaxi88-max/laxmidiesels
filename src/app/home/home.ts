
import {
  AfterViewInit,
  Component,
  OnInit,
  OnDestroy
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { WOW } from 'wowjs';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit, AfterViewInit, OnDestroy {

  private wow!: WOW;
  private interval: ReturnType<typeof setInterval> | undefined;

  currentSlide = 0;

  slides = [
    {
      image: 'ban1.png',
      title: 'Powering Your Industry',
      subtitle: 'Reliable Industrial Solutions',
      description: 'High-quality products and services for your business.'
    },
    {
      image: 'ban2.png',
      title: 'Advanced Technology',
      subtitle: 'Performance You Can Trust',
      description: 'Innovative solutions designed for maximum efficiency.'
    },
    {
      image: 'ban3.png',
      title: 'Quality & Excellence',
      subtitle: 'Your Trusted Partner',
      description: 'Delivering quality, reliability and customer satisfaction.'
    }
  ];

  // AUTO SLIDER
  ngOnInit(): void {
    this.startAutoSlide();
  }

  startAutoSlide(): void {
    this.interval = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  nextSlide(): void {
    this.currentSlide =
      (this.currentSlide + 1) % this.slides.length;
  }

  prevSlide(): void {
    this.currentSlide =
      (this.currentSlide - 1 + this.slides.length) %
      this.slides.length;
  }

  goToSlide(index: number): void {
    this.currentSlide = index;
  }

  // WOW ANIMATION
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

  // COMPONENT CLEANUP
  ngOnDestroy(): void {
    if (this.interval) {
      clearInterval(this.interval);
    }

    this.wow?.stop();
  }
}
