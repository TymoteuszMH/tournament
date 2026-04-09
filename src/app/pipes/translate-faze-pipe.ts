import { Pipe, PipeTransform } from '@angular/core';
import { Faze } from '../interfaces/Match';

@Pipe({
  name: 'translateFaze',
})
export class TranslateFazePipe implements PipeTransform {
  transform(value: string): string {
    switch(value){
      case ("finale"):
        return "Finał";
      case ("semifinals"):
        return "Półfinały"
      case ("quarterfinals"):
        return "Ćwierćfinały"
      default:
        return "";
    }
  }
}
