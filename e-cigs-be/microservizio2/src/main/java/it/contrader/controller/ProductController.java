package it.contrader.controller;

import it.contrader.dto.IStatistic;
import it.contrader.dto.ImageDTO;
import it.contrader.dto.ProductDTO;
import it.contrader.dto.StatisticDateRangeDTO;
import it.contrader.service.ImageService;
import it.contrader.service.ProductService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.List;
@Slf4j
@RestController
@RequestMapping("/product")
public class ProductController{
    @Autowired
    ProductService productService;
    @Autowired
    ImageService imageService;
    @GetMapping("/getallshopproducts")
    public List<ProductDTO> getallshopproducts(@RequestParam ("id_shop")long id_shop) {
        return productService.findAllByShop_id(id_shop);
    }
    @PostMapping("/getstatisticfromrange")
    public List<IStatistic> getstatisticfromrange(@RequestBody StatisticDateRangeDTO rangeDTO) {
        String strMinDate=rangeDTO.getMinYear()+"-"+rangeDTO.getMinMonth()+"-"+rangeDTO.getMinDay()+" "+"00:00:00";
        String strMaxDate= rangeDTO.getMaxYear()+"-"+rangeDTO.getMaxMonth()+"-"+rangeDTO.getMaxDay()+" "+"00:00:00";

        Timestamp minDate=Timestamp.valueOf(strMinDate);
        Timestamp maxDate=Timestamp.valueOf(strMaxDate);

        return productService.readShopStatistic(rangeDTO.getShop().getId(), minDate,maxDate);
    }
    @GetMapping("/filter")
    public List<ProductDTO> filter(@RequestParam("filter") String filterValue, @RequestParam("id_shop") long id_shop){
        return productService.filter(id_shop,filterValue);
    }

    @GetMapping("/orderdetail")
    public List<ProductDTO> getAll(@RequestParam(value="id_order") Long id) {
        return productService.findAllByOrder_id(id);
    }

    @GetMapping("/getallfromtype")
    public List<ProductDTO> getallfromtype(@RequestParam(value="type")String type, @RequestParam(value="productname")String productname, @RequestParam(value="shop_id")Long shop_id){
        return productService.getAllByType(type, productname, shop_id);
    }
    @PostMapping("/insertprodimages")
    public ProductDTO updateimages(@RequestParam Long id, @RequestParam(name = "images", required = false) MultipartFile[] images){
        ProductDTO dto=productService.read(id);
        List<ImageDTO> imageList = new ArrayList<>();
        if(images!=null){
            if(dto.getImages().isEmpty()&&images.length>0) {//il prodotto non ha immagini, inserisce quelle arrivate da FE
                for (MultipartFile image : images) {
                    try {
                        imageList.add(new ImageDTO(0, image.getOriginalFilename(), image.getContentType(), image.getBytes()));
                    } catch (IOException e) {
                        e.printStackTrace();
                        throw new RuntimeException(e);
                    }
                }
            }
            else if(dto.getImages().size()==images.length){//il prodotto ha lo stesso numero di immagini arrivate da FE, verranno sovrascritte
                for (MultipartFile image : images) {
                    try {
                        for (ImageDTO i:dto.getImages()) {
                            if(i.getName().equals(image.getOriginalFilename())){
                                imageList.add(new ImageDTO(i.getId(), image.getOriginalFilename(), image.getContentType(), image.getBytes()));
                                break;
                            }
                        }
                    }catch (IOException e) {
                        e.printStackTrace();
                        throw new RuntimeException(e);
                    }
                }
            }else if (dto.getImages().size()<images.length) {//il prodotto ha meno immagini di quelle arrivate, verranno sovrascritte le presenti e aggiunte delle nuove
                for(int i=0;i<images.length;i++){
                    try {
                        if(i<dto.getImages().size()){
                            imageList.add(new ImageDTO(dto.getImages().get(i).getId(), images[i].getOriginalFilename(), images[i].getContentType(), images[i].getBytes()));
                        }else{
                            imageList.add(new ImageDTO(0, images[i].getOriginalFilename(), images[i].getContentType(), images[i].getBytes()));
                        }
                    } catch (IOException e) {
                        e.printStackTrace();
                        throw new RuntimeException(e);
                    }
                }
            }else if(dto.getImages().size()>images.length){//il prodotto ha più immagini di quelle arrivate da FE, verranno eliminate le superflue
                for(int i=0;i<dto.getImages().size();i++){
                    try {
                        if(i<images.length){
                            imageList.add(new ImageDTO(dto.getImages().get(i).getId(), images[i].getOriginalFilename(), images[i].getContentType(), images[i].getBytes()));
                        }else{
                            imageService.delete(dto.getImages().get(i).getId());
                        }
                    } catch (IOException e) {
                        e.printStackTrace();
                        throw new RuntimeException(e);
                    }
                }
            }
        }else{
            for (ImageDTO i:dto.getImages()) {
                imageService.delete(i.getId());
            }
        }

        dto.setImages(imageList);
        return productService.update(dto);
    }

    @GetMapping("/getchosenimage")
    public ResponseEntity<byte[]> getimagefromproduct(@RequestParam Long idProduct,@RequestParam int imageindex) {

        ProductDTO product = productService.read(idProduct);
        // TODO: 7/12/2023 verificare che imagenumber sia sincronizzato
        ImageDTO profileImage = product.getImages().get(imageindex);

        if (profileImage == null) {
            //immagine non trovata
        }

        byte[] imageBytes = profileImage.getPicbyte();// Assume che l'immagine sia un array di byte
        HttpHeaders headers = new HttpHeaders();

        if(profileImage.getType().equals("jpeg")){
            headers.setContentType(MediaType.IMAGE_JPEG);
            headers.setContentLength(imageBytes.length);
        }else if (profileImage.getType().equals("png")) {
            headers.setContentType(MediaType.IMAGE_PNG);
            headers.setContentLength(imageBytes.length);
        }else{
            //formato non supportato
        }
        return new ResponseEntity<>(imageBytes, headers, HttpStatus.OK);
    }
    @GetMapping("/lastproductfromshop")
    public ProductDTO lastProductFromShop(@RequestParam Long id_shop){
        return productService.findLastByShopId(id_shop);
    }
    @GetMapping("/getall")
    public Iterable<ProductDTO> getAll(){
        return productService.getAll();
    }

    @DeleteMapping("/delete")
    public void delete(@RequestParam("id") long id) {
        productService.delete(id);
    }

    @PutMapping("/update")
    public ProductDTO update(@RequestBody ProductDTO dto){
        productService.update(dto);
        return dto;
    }

    @PostMapping("/insert")
    public ProductDTO insert(@RequestBody ProductDTO dto) {
        return productService.insert(dto);
    }

    @GetMapping("/read")
    public ProductDTO read(long id) {
        return productService.read(id);
    }
}
