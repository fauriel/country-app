import { Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { CountryServiceService } from '../../service/country-service.service';
import { NotFoundComponent } from "../../../shared/components/not-found/not-found.component";
import { CountryInformationComponent } from "../by-region-page/country-information/country-information.component";

@Component({
  selector: 'app-country-page',
  imports: [NotFoundComponent, CountryInformationComponent],
  templateUrl: './country-page.component.html',
  styleUrl: './country-page.component.css'
})
export class CountryPageComponent1 {

  countryCode = inject(ActivatedRoute).snapshot.params['code']
  countryService = inject(CountryServiceService)

  countryResource = rxResource({
    request: () => ({code: this.countryCode}),
    loader: ({request}) =>
      this.countryService.searchByAlphaCode(request.code)
  })
}
