package it.contrader.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class PurchasedDTO {

    private Long id;
    private OrdersDTO orders;
    private ProductDTO product;

}
