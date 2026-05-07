package it.contrader.service;

import it.contrader.dao.OrdersRepository;
import it.contrader.dto.OrdersDTO;
import it.contrader.mapper.CustomerDataMapper;
import it.contrader.mapper.OrdersMapper;
import it.contrader.model.Orders;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrdersService  implements ServiceDTO<OrdersDTO>{
    @Autowired
    private OrdersRepository ordersRepository;
    OrdersMapper mapper=OrdersMapper.INSTANCE;

    public List<OrdersDTO> findOrdersByUser_id(long id_user) {
        return mapper.toDTOList(ordersRepository.findByUser_id(id_user));
    }

    public OrdersDTO findLastOrder(){
        return mapper.toDTO(ordersRepository.findLastOrder());
    }

    @Override
    public Iterable<OrdersDTO> getAll() {
        return mapper.toDTOList((List<Orders>) ordersRepository.findAll());
    }
    @Override
    public OrdersDTO read(long id) {
        return mapper.toDTO(ordersRepository.findById(id).get());
    }

    @Override
    public OrdersDTO insert(OrdersDTO ordersDTO) {
        return mapper.toDTO(ordersRepository.save(mapper.toEntity(ordersDTO)));
    }

    @Override
    public OrdersDTO update(OrdersDTO ordersDTO) {
        return mapper.toDTO(ordersRepository.save(mapper.toEntity(ordersDTO)));
    }

    @Override
    public void delete(long id) {
        ordersRepository.deleteById(id);
    }

}
