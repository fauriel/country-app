import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { CountryInterface } from '../interfaces/rest-country.interface';
import { catchError, delay, map, Observable, of, tap, throwError } from 'rxjs';
import { Country } from '../interfaces/country.interface';
import { CountryMapper } from '../mapper/country.mapper';
import { Region } from '../interfaces/region.type';

 const API_URL = 'https://restcountries.com/v3.1'

@Injectable({
  providedIn: 'root'
})
export class CountryServiceService {

  private http  = inject(HttpClient)
  //CACHE
  private queyCacheCapital = new Map<string, Country[]>();
  private queyCacheName = new Map<string, Country[]>()
  private queyCacheRegion = new Map<Region, Country[]>()






  searchByCapital(query: string): Observable<Country[]>{
     query = query.toLowerCase()
    console.log(`emitiendo valor ${query}`);

    if(this.queyCacheCapital.has(query)){
      return of(this.queyCacheCapital.get(query) ?? [])
    }


     return this.http.get<CountryInterface[]>(`${API_URL}/capital/${query}`)
     .pipe(
       map((resp) =>
        CountryMapper.mapRestCountryArrayToArray(resp)),

       catchError(err => {
        console.log(err);

       return throwError(() => new Error(err))
       })
     )
  }

    searchByName(query: string): Observable<Country[]>{
     query = query.toLowerCase()

     console.log(`emitiendo valor ${query}`);

    if(this.queyCacheName.has(query)){
      return of(this.queyCacheName.get(query) ?? [])
    }

     return this.http.get<CountryInterface[]>(`${API_URL}/name/${query}`)
     .pipe(
       map((resp) =>
        CountryMapper.mapRestCountryArrayToArray(resp)),
       tap( countries => this.queyCacheName.set(query, countries)),
       delay(500),
       catchError(err => {
        console.log(err);

       return throwError(() => new Error(err))
       })
     )
  }

  searchByAlphaCode(code: string){
     code = code.toLowerCase()

     return this.http.get<CountryInterface[]>(`${API_URL}/alpha/${code}`)
     .pipe(
       map((resp) =>
        CountryMapper.mapRestCountryArrayToArray(resp)),
       map(countries => countries.at(0)),
       catchError(err => {
        console.log(err);

       return throwError(() => new Error(err))
       })
     )
  }

   searchByRegion(region: Region){
    if(this.queyCacheRegion.has(region)){
      return of(this.queyCacheRegion.get(region) ?? [])
    }

     return this.http.get<CountryInterface[]>(`${API_URL}/region/${region}`)
     .pipe(
       map((resp) =>
        CountryMapper.mapRestCountryArrayToArray(resp)),
       tap( countries => this.queyCacheRegion.set(region, countries)),
       delay(500),
       catchError(err => {
        console.log(err);

       return throwError(() => new Error(err))
       })
     )
  }
  constructor() { }
}
