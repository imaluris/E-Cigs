package it.contrader.controller;

import it.contrader.dto.ShopDTO;
import it.contrader.service.ShopService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
@Slf4j
@RestController
@RequestMapping("/shop")
public class ShopController{
    @Autowired
    ShopService shopService;

    @GetMapping("/readfromuser")
    public ShopDTO readfromuser(@RequestParam(value="id") Long id) {
        return shopService.findByuser_id(id);
    }

    @GetMapping("/getall")
    public Iterable<ShopDTO> getAll() {
        return shopService.getAll();
    }


    @DeleteMapping("/delete")
    public void delete(@RequestParam("id") long id) {
        shopService.delete(id);
    }

    @PutMapping("/update")
    public ShopDTO update(@RequestBody ShopDTO dto){
        shopService.update(dto);
        return dto;
    }

    @PostMapping("/insert")
    public ShopDTO insert(@RequestBody ShopDTO dto) {
        return shopService.insert(dto);
    }

    @GetMapping("/read")
    public ShopDTO read(long id) {
        return shopService.read(id);
    }
}
