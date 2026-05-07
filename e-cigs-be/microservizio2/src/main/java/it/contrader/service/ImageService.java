package it.contrader.service;

import it.contrader.dao.ImageRepository;
import it.contrader.dto.ImageDTO;
import it.contrader.mapper.ImageMapper;
import it.contrader.model.Image;
import it.contrader.model.Orders;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ImageService implements ServiceDTO<ImageDTO>{
    @Autowired
    private ImageRepository imageRepository;

    ImageMapper mapper=ImageMapper.INSTANCE;

    @Override
    public Iterable<ImageDTO> getAll() {
        return mapper.toDTOList((List<Image>) imageRepository.findAll());
    }

    @Override
    public ImageDTO read(long id) {
        return mapper.toDTO(imageRepository.findById(id).get());
    }
    @Override
    public ImageDTO insert(ImageDTO dto) {
        return mapper.toDTO(imageRepository.save(mapper.toEntity(dto)));
    }

    @Override
    public ImageDTO update(ImageDTO imageDTO) {
        return mapper.toDTO(imageRepository.save(mapper.toEntity(imageDTO)));
    }
    @Override
    public void delete(long id) {
        imageRepository.deleteById(id);
    }

}
