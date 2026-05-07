package it.contrader.service;

import it.contrader.dao.ShopRepository;
import it.contrader.dto.ShopDTO;
import it.contrader.mapper.ShopMapper;
import it.contrader.model.Shop;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ShopService implements ServiceDTO<ShopDTO>{
    ShopMapper mapper=ShopMapper.INSTANCE;

    @Autowired
    private ShopRepository repository;

    public ShopDTO findByuser_id(long user_id){
        return mapper.toDTO(repository.findByUser_id(user_id));
    }

    public Iterable<ShopDTO> getAll() {
        return mapper.toDTOList((List<Shop>) repository.findAll());
    }

    @Override
    public ShopDTO read(long id) {
        return mapper.toDTO(repository.findById(id).get());
    }

    @Override
    public ShopDTO insert(ShopDTO shopDTO) {
        return mapper.toDTO(repository.save(mapper.toEntity(shopDTO)));
    }

    @Override
    public ShopDTO update(ShopDTO shopDTO) {
        return mapper.toDTO(repository.save(mapper.toEntity(shopDTO)));
    }

    @Override
    public void delete(long id) {
        repository.deleteById(id);
    }

}
