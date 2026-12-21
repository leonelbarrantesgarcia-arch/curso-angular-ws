import { Component, computed, signal } from '@angular/core';

@Component({
  templateUrl: './hero-page.component.html',
})
export class HeroPageComponent {
  readonly name = signal('Iron man');
  readonly age = signal(45);

  readonly heroDescription = computed(() => `${this.name()} - ${this.age()}`);

  readonly capitalizedName = computed(() => this.name().toUpperCase());

  changeHero() {
    this.name.set('Spider man');
    this.age.set(22);
  }

  changeAge() {
    this.age.set(60);
  }

  resetForm() {
    this.name.set('Iron man');
    this.age.set(45);
  }
}
