import { Component } from '@angular/core';

import { TopMenuComponent } from "../../components/top-menu/top-menu.component";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-country-layout',
  imports: [RouterOutlet, TopMenuComponent],
  templateUrl: './country-layout.component.html',
  styleUrl: './country-layout.component.css'
})
export class CountryLayoutComponent {

}
