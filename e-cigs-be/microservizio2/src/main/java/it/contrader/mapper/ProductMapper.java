package it.contrader.mapper;

import it.contrader.dto.ProductDTO;
import it.contrader.model.Product;
import org.mapstruct.Mapper;
import org.mapstruct.factory.Mappers;

import java.util.List;

@Mapper
public interface ProductMapper extends IMapper<ProductDTO,Product>{
    ProductMapper INSTANCE= Mappers.getMapper(ProductMapper.class);

    @Override
    Product toEntity(ProductDTO productDTO);

    @Override
    ProductDTO toDTO(Product product);

    @Override
    List<Product> toEntityList(List<ProductDTO> productDTOS);

    @Override
    List<ProductDTO> toDTOList(List<Product> products);
}
