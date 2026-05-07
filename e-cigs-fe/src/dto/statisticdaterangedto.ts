import { ShopDTO } from './shopdto';

export class StatisticDateRangeDTO {

    minDay: string;
 
    maxDay: string;
 
    minMonth: string;
 
    maxMonth: string;

    minYear: string;

    maxYear: string;
    
    shop!: ShopDTO;

    constructor(minDay: string, maxDay: string, minMonth: string, maxMonth: string, minYear: string, maxYear: string) {
       this.minDay = minDay;
       this.maxDay = maxDay;
       this.minMonth = minMonth;
       this.maxMonth=maxMonth;
       this.minYear=minYear;
       this.maxYear=maxYear;

   }

   setShopDTO(shopDTO:ShopDTO){
    this.shop=shopDTO
 }
 
 }