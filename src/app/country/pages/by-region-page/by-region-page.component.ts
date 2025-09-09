import { Component, inject, resource, signal } from '@angular/core';
import { CountryServiceService } from '../../service/country-service.service';
import { Region } from '../../interfaces/region.type';
import { ContryListComponent } from "../../components/contry-list/contry-list.component";
import { firstValueFrom, of } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-by-region-page',
  imports: [ ContryListComponent],
  templateUrl: './by-region-page.component.html',
  styleUrl: './by-region-page.component.css'
})
export class ByRegionPageComponent {
countryService = inject(CountryServiceService);

  public regions: Region[] = [
    'Africa',
    'Americas',
    'Asia',
    'Europe',
    'Oceania',
    'Antarctic',
  ];
  selectedRegion = signal<Region|null>(null)

  selectRegion(region: Region){
    this.selectedRegion.set(region)

  }

    countryResource = rxResource({
    request: () => ({ region: this.selectedRegion() }),
    loader:  ({ request }) => {
      if (!request.region) return of([]);

      return this.countryService.searchByRegion(request.region)
    },
    });

}
