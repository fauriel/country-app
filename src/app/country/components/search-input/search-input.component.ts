import { Component, effect, input, linkedSignal, output, signal } from '@angular/core';

@Component({
  selector: 'app-search-input',
  imports: [],
  templateUrl: './search-input.component.html',
  styleUrl: './search-input.component.css'
})
export class SearchInputComponent {

  value = output<string>();
  placeholder = input('buscar')
  initalValue = input<string>()

  inputValue = linkedSignal<string>(() => this.initalValue() ?? '')
  debounceEffect = effect((onCleanup) => {
    const value = this.inputValue()

    const timeout = setTimeout(() => {
      this.value.emit(value)

    }, 500);


    onCleanup(() => {
      clearTimeout(timeout)
    })
  })

}
