package it.contrader.controller;

import it.contrader.dto.CustomerDataDTO;
import it.contrader.dto.ImageDTO;
import it.contrader.service.CustomerDataService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
@Slf4j
@RestController
@RequestMapping("/customer")
public class CustomerDataController{
    @Autowired
    CustomerDataService customerDataService;
    @GetMapping(value = "/readfromuser")
    public CustomerDataDTO readfromuser( @RequestParam(value = "id") Long id ) {
        return customerDataService.findByuser_id(id);
    }
    @GetMapping("/getallnotnull")
    public Iterable<CustomerDataDTO> getAllNotNull(){
        return customerDataService.getAllNotNull();
    }

    @PostMapping("/updateimage")
    public CustomerDataDTO updateimage(@RequestParam Long id, @RequestParam("image") MultipartFile file){
        CustomerDataDTO dto=customerDataService.read(id);
        try {
            dto.setImage(new ImageDTO(0, file.getOriginalFilename(), file.getContentType(), file.getBytes()));
            return customerDataService.update(dto);
        } catch (IOException e) {
            e.printStackTrace();
            throw new RuntimeException(e);
        }
    }
    @GetMapping("/getimage")
    public ResponseEntity<byte[]> getimagefromcustomer(@RequestParam Long id) {
        CustomerDataDTO customer = customerDataService.read(id);
        ImageDTO profileImage = customer.getImage();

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

    @PostMapping("/insert2")
    public CustomerDataDTO insert2(@RequestBody CustomerDataDTO customerDataDTO) {

        System.out.println("ciao");
        return customerDataService.insert(customerDataDTO);
    }
    @GetMapping("/getall")
    public Iterable<CustomerDataDTO> getAll(){
        return customerDataService.getAll();
    }

    @DeleteMapping("/delete")
    public void delete(@RequestParam("id") long id) {
        customerDataService.delete(id);
    }

    @PutMapping("/update")
    public CustomerDataDTO update(@RequestBody CustomerDataDTO dto){
        customerDataService.update(dto);
        return dto;
    }

    @PostMapping("/insert")
    public CustomerDataDTO insert(@RequestBody CustomerDataDTO dto) {
        return customerDataService.insert(dto);
    }

    @GetMapping("/read")
    public CustomerDataDTO read(long id) {
        return customerDataService.read(id);
    }

}
