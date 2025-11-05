import { Component, signal } from '@angular/core';
import { Header } from '../header/header';
import { Patversme } from '../models/patversme';
import { Field, form } from '@angular/forms/signals';
import { Suns } from '../models/suns';



@Component({
  selector: 'app-body',
  imports: [Header, Field],
  templateUrl: './body.html',
  styleUrl: './body.css',
})
export class Body {

  // suņa vārdu un svaru <input> laukos
  // katras rindas beigās pogu "dzēst"

  private tuksSuns(): Suns {
    return {
      name: '',
      weight: 0,
    }
  }

  patversemesSignals = signal<Patversme>({
    nosaukums: 'Laimes patversme',
    adrese: 'Brīvības iela 100, Rīga',
    suni: [this.tuksSuns()],
  });

  pievienot() {
    this.patversemesSignals.update((signalaPasreizejaVertiba) => ({
      ...signalaPasreizejaVertiba,
      suni: [...signalaPasreizejaVertiba.suni, this.tuksSuns()]
    }));
  }

  dzestSuni(index: number) {
    this.patversemesSignals.update((p) => ({
      ...p,
      suni: p.suni.filter((_, i) => i !== index)
    }));
  }

  patversmesForma = form(this.patversemesSignals)

}
