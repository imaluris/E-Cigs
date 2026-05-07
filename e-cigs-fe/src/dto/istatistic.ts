
export class IStatisticDTO {

    soldProductsCount: number;
    
    dayOfMonth: number;
 
    constructor(soldProductsCount: number, dayOfMonth: number) {
       this.soldProductsCount = soldProductsCount;
       this.dayOfMonth = dayOfMonth;
   }
 
 }