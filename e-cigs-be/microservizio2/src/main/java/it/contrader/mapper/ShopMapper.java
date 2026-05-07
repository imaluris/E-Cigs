package it.contrader.mapper;

import it.contrader.dto.ShopDTO;
import it.contrader.model.Shop;
import org.mapstruct.Mapper;
import org.mapstruct.factory.Mappers;

import java.util.List;

@Mapper
public interface ShopMapper extends IMapper<ShopDTO,Shop>{
    ShopMapper INSTANCE= Mappers.getMapper(ShopMapper.class);

    @Override
    Shop toEntity(ShopDTO shopDTO);

    @Override
    ShopDTO toDTO(Shop shop);

    @Override
    List<Shop> toEntityList(List<ShopDTO> shopDTOS);

    @Override
    List<ShopDTO> toDTOList(List<Shop> shops);
}
