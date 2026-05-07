package it.contrader.service;

import it.contrader.dao.ProductRepository;
import it.contrader.dto.IStatistic;
import it.contrader.dto.ProductDTO;
import it.contrader.mapper.ProductMapper;
import it.contrader.model.Orders;
import it.contrader.model.Product;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.sql.Timestamp;
import java.util.List;

@Service
public class ProductService implements ServiceDTO<ProductDTO>{
    ProductMapper mapper=ProductMapper.INSTANCE;

    @Autowired
    private ProductRepository repository;

    public List<ProductDTO> findAllByShop_id(long shop_id){
        return mapper.toDTOList(repository.findAllByShop_id(shop_id));
    }

    public List<ProductDTO> findAllByOrder_id(long order_id){
        return mapper.toDTOList(repository.findAllByOrder_id(order_id));
    }

    public List<ProductDTO> filter(long order_id, String filterValue){
        return mapper.toDTOList(repository.filter(order_id,filterValue));
    }

    public List<IStatistic> readShopStatistic(long id_shop, Timestamp minDate, Timestamp maxDate){
        return repository.findStatisticBy( minDate, maxDate,id_shop);
    }

    public List<ProductDTO> getAllByType(String type, String productname, Long shop_id){
        return mapper.toDTOList(repository.findAllByType(type, productname, shop_id));
    }
    public ProductDTO findLastByShopId(Long shopId){
        return mapper.toDTO(repository.findFirstByShop_idOrderByIdDesc(shopId));
    }

    @Override
    public Iterable<ProductDTO> getAll() {
        return mapper.toDTOList((List<Product>) repository.findAll());
    }
    @Override
    public ProductDTO read(long id) {
        return mapper.toDTO(repository.findById(id).get());
    }

    @Override
    public ProductDTO insert(ProductDTO productDTO) {
        return mapper.toDTO(repository.save(mapper.toEntity(productDTO)));
    }
    @Override
    public ProductDTO update(ProductDTO dto) {
        return mapper.toDTO(repository.save(mapper.toEntity(dto)));
    }
    @Override
    public void delete(long id) {
        repository.deleteById(id);
    }

}
