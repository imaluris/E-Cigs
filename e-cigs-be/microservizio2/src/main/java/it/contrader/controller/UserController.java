package it.contrader.controller;

import it.contrader.dto.UserDTO;
import it.contrader.service.UserService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
@Slf4j
@RestController
@RequestMapping("/user")
public class UserController{
    @Autowired
    UserService userService;
    @GetMapping("/getall")
    public Iterable<UserDTO> getAll(){
        return userService.getAll();
    }

    @DeleteMapping("/delete")
    public void delete(@RequestParam("id") long id) {
        userService.delete(id);
    }

    @PutMapping("/update")
    public UserDTO update(@RequestBody UserDTO dto){
        userService.update(dto);
        return dto;
    }

    @PostMapping("/insert")
    public UserDTO insert(@RequestBody UserDTO dto) {
        return userService.insert(dto);
    }

    @GetMapping("/read")
    public UserDTO read(long id) {
        return userService.read(id);
    }

    @GetMapping(value = "/getlastuser")
    public UserDTO lastuser(){
        return userService.findLastUser();
    }
}
