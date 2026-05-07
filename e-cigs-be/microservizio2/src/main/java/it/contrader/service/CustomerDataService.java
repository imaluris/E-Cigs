package it.contrader.service;

import it.contrader.dao.CustomerDataRepository;
import it.contrader.dto.CustomerDataDTO;
import it.contrader.mapper.CustomerDataMapper;
import it.contrader.model.CustomerData;
import it.contrader.model.Orders;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;


@Service
public class CustomerDataService  implements ServiceDTO<CustomerDataDTO>{

    CustomerDataMapper mapper=CustomerDataMapper.INSTANCE;

    @Autowired
    private CustomerDataRepository repository;

    public CustomerDataDTO findByuser_id(long user_id){
        return mapper.toDTO(repository.findByUser_id(user_id));
    }
    public Iterable<CustomerDataDTO> getAllNotNull(){
        return mapper.toDTOList(repository.findAllNotNull());
    }

    @Override
    public Iterable<CustomerDataDTO> getAll() {
        return mapper.toDTOList((List<CustomerData>) repository.findAll());
    }
    @Override
    public CustomerDataDTO read(long id) {
        return mapper.toDTO(repository.findById(id).get());
    }

    @Override
    public CustomerDataDTO insert(CustomerDataDTO customerDataDTO) {
        return mapper.toDTO(repository.save(mapper.toEntity(customerDataDTO)));
    }
    @Override
    public CustomerDataDTO update(CustomerDataDTO dto) {
        return mapper.toDTO(repository.save(mapper.toEntity(dto)));
    }

    @Override
    public void delete(long id) {
        repository.deleteById(id);
    }

}