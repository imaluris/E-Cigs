package it.contrader.controller;

import it.contrader.dto.OrdersDTO;
import it.contrader.service.OrdersService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@Slf4j
@RestController
@RequestMapping("/orders")
public class OrdersController{
    @Autowired
    OrdersService ordersService;


    @GetMapping("/readfromuser")
    public List<OrdersDTO> readfromuser(@RequestParam("id_user") long id_user) {
        return ordersService.findOrdersByUser_id(id_user);
    }

    @GetMapping("/read")
    public OrdersDTO read(@RequestParam("id")long id_order){
        return ordersService.read(id_order);
    }

    @GetMapping("/findlast")
    public OrdersDTO findLast(){
        return ordersService.findLastOrder();
    }
    @GetMapping("/getall")
    public Iterable<OrdersDTO> getAll(){
        return ordersService.getAll();
    }

    @DeleteMapping("/delete")
    public void delete(@RequestParam("id") long id) {
        ordersService.delete(id);
    }

    @PutMapping("/update")
    public OrdersDTO update(@RequestBody OrdersDTO dto){
        ordersService.update(dto);
        return dto;
    }

    @PostMapping("/insert")
    public OrdersDTO insert(@RequestBody OrdersDTO dto) {
        return ordersService.insert(dto);
    }


}
