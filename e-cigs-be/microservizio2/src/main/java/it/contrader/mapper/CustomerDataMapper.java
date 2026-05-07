package it.contrader.mapper;

import it.contrader.dto.CustomerDataDTO;
import it.contrader.model.CustomerData;
import org.mapstruct.Mapper;
import org.mapstruct.factory.Mappers;

import java.util.List;
import java.util.stream.Stream;

@Mapper
public interface CustomerDataMapper extends IMapper<CustomerDataDTO, CustomerData> {
    CustomerDataMapper INSTANCE= Mappers.getMapper(CustomerDataMapper.class);
    @Override
    CustomerData toEntity(CustomerDataDTO customerDataDTO);

    @Override
    CustomerDataDTO toDTO(CustomerData customerData);

    @Override
    List<CustomerData> toEntityList(List<CustomerDataDTO> customerDataDTOS);

    @Override
    List<CustomerDataDTO> toDTOList(List<CustomerData> customerData);
}
