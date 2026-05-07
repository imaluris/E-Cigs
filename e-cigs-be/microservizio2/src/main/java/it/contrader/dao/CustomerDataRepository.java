package it.contrader.dao;

import it.contrader.model.CustomerData;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import javax.transaction.Transactional;
import java.util.List;

@Repository
@Transactional
public interface CustomerDataRepository extends CrudRepository<CustomerData, Long> {
    CustomerData findByUser_id(long user_id);

    @Query(value="SELECT * FROM customer_data INNER JOIN user ON customer_data.user_id=user.id WHERE user_id IS NOT NULL AND user.usertype!=0",nativeQuery = true)
    List<CustomerData> findAllNotNull();
}
