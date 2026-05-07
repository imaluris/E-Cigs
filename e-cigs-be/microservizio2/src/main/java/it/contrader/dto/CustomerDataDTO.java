package it.contrader.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CustomerDataDTO {
    private Long id;
    private String name;
    private String surname;
    private Date dateofbirth;
    private Date creationdate;
    private String gender;
    private String country;
    private String province;
    private String residency;
    private String address;
    private UserDTO user;
    private ImageDTO image;

}
