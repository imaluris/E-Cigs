package it.contrader.mapper;

import it.contrader.dto.OrdersDTO;
import it.contrader.model.Orders;
import org.mapstruct.Mapper;
import org.mapstruct.factory.Mappers;

import java.util.List;

@Mapper
public interface OrdersMapper extends IMapper<OrdersDTO,Orders>{
    OrdersMapper INSTANCE= Mappers.getMapper(OrdersMapper.class);

    @Override
    Orders toEntity(OrdersDTO ordersDTO);

    @Override
    OrdersDTO toDTO(Orders orders);

    @Override
    List<Orders> toEntityList(List<OrdersDTO> dtoList);

    @Override
    List<OrdersDTO> toDTOList(List<Orders> orders);
}
