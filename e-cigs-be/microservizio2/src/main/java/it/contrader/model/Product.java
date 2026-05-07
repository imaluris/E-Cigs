
package it.contrader.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import java.math.BigDecimal;
import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Data
@Entity
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(cascade = CascadeType.MERGE)
    private Shop shop;

    private String productname;

    private String description;

    private String type;

    private BigDecimal price;

    private int serial;

    private String brand;

    @OneToMany(cascade = CascadeType.MERGE)
    private List<Image> images;
}
