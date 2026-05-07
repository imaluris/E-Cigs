package it.contrader.dao;

import it.contrader.model.Shop;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import javax.transaction.Transactional;

@Repository
@Transactional
public interface ShopRepository extends CrudRepository<Shop, Long> {
    Shop findByUser_id(long user_id);

}
