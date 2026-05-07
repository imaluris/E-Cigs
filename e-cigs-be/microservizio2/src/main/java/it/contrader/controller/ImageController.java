package it.contrader.controller;

import it.contrader.dto.CustomerDataDTO;
import it.contrader.dto.ImageDTO;
import it.contrader.service.CustomerDataService;
import it.contrader.service.ImageService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
@Slf4j
@RestController
@RequestMapping("/image")
public class ImageController{
    @Autowired
    ImageService imageService;
    @Autowired
    CustomerDataService customerDataService;
    @PostMapping("/insertimage")
    public ImageDTO insert(@RequestBody CustomerDataDTO customerDataDTO, @RequestParam("image") MultipartFile file) {
        if (!file.isEmpty()) {
            System.out.println(file.getOriginalFilename());
            try {
                return imageService.insert(new ImageDTO(0, file.getOriginalFilename(), file.getContentType(), file.getBytes()));
            }catch (IOException e) {
                throw new RuntimeException(e);
            }
        } else {
            return null;// Gestisci il caso in cui l'immagine non sia stata fornita correttamente
        }
    }

    @GetMapping("/getall")
    public Iterable<ImageDTO> getAll(){
        return imageService.getAll();
    }

    @DeleteMapping("/delete")
    public void delete(@RequestParam("id") long id) {
        imageService.delete(id);
    }

    @PutMapping("/update")
    public ImageDTO update(@RequestBody ImageDTO dto){
        imageService.update(dto);
        return dto;
    }

    @PostMapping("/insert")
    public ImageDTO insert(@RequestBody ImageDTO dto) {
        return imageService.insert(dto);
    }

    @GetMapping("/read")
    public ImageDTO read(long id) {
        return imageService.read(id);
    }
}