import { Component, input } from '@angular/core';

import { Country } from '../../interfaces/country.interface';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-contry-list',
  imports: [DecimalPipe, RouterLink],
  templateUrl: './contry-list.component.html',
  styleUrl: './contry-list.component.css'
})
export class ContryListComponent {

  countries = input.required<Country[]>()
  errorMessage = input<string | null | unknown>()
  loading = input<boolean>(false)
  isEmpty = input<boolean>(false)

}
