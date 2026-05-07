package it.contrader.mapper;

import it.contrader.dto.ImageDTO;
import it.contrader.model.Image;
import org.mapstruct.Mapper;
import org.mapstruct.factory.Mappers;

import java.util.List;

@Mapper
public interface ImageMapper extends IMapper<ImageDTO,Image>{
    ImageMapper INSTANCE= Mappers.getMapper(ImageMapper.class);
    @Override
    Image toEntity(ImageDTO imageDTO);

    @Override
    ImageDTO toDTO(Image image);

    @Override
    List<Image> toEntityList(List<ImageDTO> imageDTOS);

    @Override
    List<ImageDTO> toDTOList(List<Image> images);
}
