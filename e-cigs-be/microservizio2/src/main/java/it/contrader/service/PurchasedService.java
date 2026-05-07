package it.contrader.service;

import it.contrader.dao.PurchasedRepository;
import it.contrader.dto.PurchasedDTO;
import it.contrader.mapper.PurchasedMapper;
import it.contrader.model.Purchased;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class PurchasedService implements ServiceDTO<PurchasedDTO>{

    @Autowired
    private PurchasedRepository repository;

    PurchasedMapper mapper= PurchasedMapper.INSTANCE;
    @Override
    public Iterable<PurchasedDTO> getAll() {
        return null;
    }

    @Override
    public PurchasedDTO read(long id) {
        return mapper.toDTO(repository.findById(id).get());
    }

    @Override
    public PurchasedDTO insert(PurchasedDTO purchasedDTO) {
        return mapper.toDTO(repository.save(mapper.toEntity(purchasedDTO)));
    }

    @Override
    public PurchasedDTO update(PurchasedDTO purchasedDTO) {
        return mapper.toDTO(repository.save(mapper.toEntity(purchasedDTO)));
    }

    @Override
    public void delete(long id) {
        repository.deleteById(id);
    }
}
