import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'search'
})
export class SearchPipe implements PipeTransform {

  transform(value: any[],keyword: string): any[] {
    // console.log(keyword)
    // console.log(value,"from search")
    const filteredRecipes:any[]=value.filter((item:any)=>item.name.toLowerCase().includes(keyword.toLowerCase()))
    return filteredRecipes;
  }

}
