import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {

  transform(value: any[], keyword: string): any[] {
    // console.log(keyword)
    if (keyword) {
      const filteredArray = value.filter((item: any) => item.cuisine == keyword || item.mealType.includes(keyword))
      return filteredArray;
    }
    else{
      return value
    }

  }

}
