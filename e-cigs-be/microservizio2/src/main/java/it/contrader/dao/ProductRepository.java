package it.contrader.dao;

import it.contrader.dto.IStatistic;
import it.contrader.model.Product;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import javax.transaction.Transactional;
import java.sql.Timestamp;
import java.util.List;

@Repository
@Transactional
public interface ProductRepository extends CrudRepository<Product,Long> {
    List<Product> findAllByShop_id(long shop_id);
    @Query(value="SELECT * FROM `e-cigs_db_rest`.product CROSS JOIN `e-cigs_db_rest`.purchased ON product.id = purchased.product_id WHERE orders_id=?1",nativeQuery = true)
    List<Product> findAllByOrder_id(long order_id);

    @Query(value="SELECT * FROM `e-cigs_db_rest`.product WHERE shop_id = ?1 && ( productname LIKE concat('%',?2,'%') || serial LIKE concat('%',?2,'%') || type LIKE concat('%',?2,'%')|| price LIKE concat('%',?2,'%')|| brand LIKE concat('%',?2,'%'))", nativeQuery = true)
    List<Product> filter(long id_shop,String filterValue);

    @Query(value="SELECT COUNT(Purchased.product_id) AS soldProductsCount, day(Orders.orderdate) AS dayOfMonth " +
            "FROM `e-cigs_db_rest`.Purchased INNER JOIN Orders on Purchased.orders_id=Orders.id WHERE Orders.orderdate BETWEEN ?1 AND ?2 and  Orders.shop_id=?3  GROUP BY day(Orders.orderdate)"
            , nativeQuery = true)
    List<IStatistic> findStatisticBy(Timestamp minDate, Timestamp maxDate, long id_shop);
    @Query(value="SELECT * FROM `e-cigs_db_rest`.product WHERE type = ?1 && NOT productname = ?2 && shop_id = ?3"
            , nativeQuery = true)
    List<Product> findAllByType(String type, String productname, Long shop_id);

    Product findFirstByShop_idOrderByIdDesc(Long shop_id);


}
