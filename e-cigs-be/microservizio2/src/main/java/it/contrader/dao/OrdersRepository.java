package it.contrader.dao;

import it.contrader.model.Orders;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import javax.transaction.Transactional;
import java.util.List;

@Repository
@Transactional
public interface OrdersRepository extends CrudRepository <Orders,Long>{
    List<Orders> findByUser_id(long id_user);
    @Query(value="SELECT * FROM `e-cigs_db_rest`.orders ORDER BY orderdate DESC LIMIT 1",nativeQuery = true)

    Orders findLastOrder();
}
