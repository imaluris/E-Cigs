package it.contrader.mapper;

import it.contrader.dto.PurchasedDTO;
import it.contrader.model.Purchased;
import org.mapstruct.Mapper;
import org.mapstruct.factory.Mappers;

import java.util.List;

@Mapper
public interface PurchasedMapper extends IMapper<PurchasedDTO,Purchased>{
    PurchasedMapper INSTANCE= Mappers.getMapper(PurchasedMapper.class);

    @Override
    Purchased toEntity(PurchasedDTO purchasedDTO);

    @Override
    PurchasedDTO toDTO(Purchased purchased);

    @Override
    List<Purchased> toEntityList(List<PurchasedDTO> purchasedDTOS);

    @Override
    List<PurchasedDTO> toDTOList(List<Purchased> purchaseds);
}

