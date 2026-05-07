package it.contrader.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class StatisticDateRangeDTO {
    String minYear;
    String minMonth;
    String minDay;
    String maxYear;
    String maxMonth;
    String maxDay;
    ShopDTO shop;
}
