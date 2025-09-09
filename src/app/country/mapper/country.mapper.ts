import { Country } from '../interfaces/country.interface';
import { CountryInterface, Translation } from '../interfaces/rest-country.interface';
export class CountryMapper {


  //static RestCountry

  static mapRestCountry(countryInterface: CountryInterface): Country{
    return {
      capital: countryInterface.capital?.[0],
      cca2: countryInterface.cca2,
      flag: countryInterface.flag,
      flagSvg: countryInterface.flags.svg,
      name: countryInterface.translations['spa'].common ?? 'No existe',

      population: countryInterface.population,

      region: countryInterface.region,
      subRegion: countryInterface.subregion
    };
  }


  static mapRestCountryArrayToArray(restCountryArray: CountryInterface[]): Country[]{
    return restCountryArray.map(this.mapRestCountry)

  }
}
