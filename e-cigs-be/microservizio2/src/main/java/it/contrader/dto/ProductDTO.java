package it.contrader.dto;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;


@Data
@AllArgsConstructor
@NoArgsConstructor

public class ProductDTO {
    private Long id;

    private ShopDTO shop;

    private String productname;

    private String description;

    private String type;

    private BigDecimal price;

    private int serial;

    private String brand;

    private List<ImageDTO> images;
}