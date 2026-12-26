import { Component, computed, signal } from '@angular/core';

@Component({
  templateUrl: './hero-page.component.html',
})
export class HeroPageComponent {
  readonly resetHero = signal(true);

  readonly hero = computed(() => {
    void this.resetHero();
    return {
      name: signal('Iron man'),
      age: signal(45),
    };
  });

  readonly heroDescription = computed(
    () => `${this.hero().name()} - ${this.hero().age()}`,
  );

  readonly capitalizedName = computed(() => this.hero().name().toUpperCase());
}
