import { Component, inject, resource, signal } from '@angular/core';
import { SearchInputComponent } from "../../components/search-input/search-input.component";
import { ContryListComponent } from "../../components/contry-list/contry-list.component";
import { CountryServiceService } from '../../service/country-service.service';
import { firstValueFrom } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-by-country-page',
  imports: [SearchInputComponent, ContryListComponent],
  templateUrl: './by-country-page.component.html',
  styleUrl: './by-country-page.component.css'
})
export class ByCountryPageComponent {
  countryService = inject(CountryServiceService);
 activatedRoute = inject(ActivatedRoute)
  router = inject(Router)

  queryParam = this.activatedRoute.snapshot.queryParamMap.get('query') ?? '';
 query = signal(this.queryParam);

  countryResource = resource({
    request: () => ({ query: this.query() }),
    loader: async ({ request }) => {
      if (!request.query) return [];
      this.router.navigate(['/country/by-country'], {
        queryParams: {
          query: request.query,
        }
       })
      return await firstValueFrom(
        this.countryService.searchByName(request.query)
      );
    },
  });

}
