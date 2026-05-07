package it.contrader.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@AllArgsConstructor
@NoArgsConstructor
public class ShopDTO {
    private Long id;
    private UserDTO user;
    private String shopname;
    private String description;
    private String country;
    private String province;
    private String residency;
    private String address;
}
