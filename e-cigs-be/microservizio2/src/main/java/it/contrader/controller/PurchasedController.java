package it.contrader.controller;

import it.contrader.dto.PurchasedDTO;
import it.contrader.service.PurchasedService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@Slf4j
@RestController
    @RequestMapping("/purchased")
public class PurchasedController{
    @Autowired
    PurchasedService purchasedService;

    @GetMapping("/getall")
    public Iterable<PurchasedDTO> getAll(){
        return purchasedService.getAll();
    }

    @DeleteMapping("/delete")
    public void delete(@RequestParam("id") long id) {
        purchasedService.delete(id);
    }

    @PutMapping("/update")
    public PurchasedDTO update(@RequestBody PurchasedDTO dto){
        purchasedService.update(dto);
        return dto;
    }

    @PostMapping("/insert")
    public PurchasedDTO insert(@RequestBody PurchasedDTO dto) {
        System.out.println("mario dentro controller" + dto);
        return purchasedService.insert(dto);
    }

    @GetMapping("/read")
    public PurchasedDTO read(long id) {
        return purchasedService.read(id);
    }
}
