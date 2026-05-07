import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'bytesToMb'
})
export class BytesToMbPipe implements PipeTransform {
  transform(value: number): string {
    if (value === 0) {
      return '0 MB';
    }

    const bytes = Math.abs(value);
    const megabytes = bytes / (1024 * 1024);

    const roundedMb = Math.round(megabytes * 100) / 100; // Arrotonda a due decimali

    return `${roundedMb} MB`;
  }
}
