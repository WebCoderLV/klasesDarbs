import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

  // Pogu, kas pievieno suni
  // Suņu skaita rādītāju

  public sunuSkaititajs = input.required<number>();
  public plussSuns = output<void>();

  public pievienotSuni() {
    this.plussSuns.emit();
  }

}
