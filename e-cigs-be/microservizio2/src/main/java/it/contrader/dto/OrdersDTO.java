package it.contrader.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.sql.Timestamp;
@Data
@AllArgsConstructor
@NoArgsConstructor
public class OrdersDTO {

    private long id;
    private ShopDTO shop;
    private UserDTO user;
    private Timestamp orderdate;
    private BigDecimal total;
}
