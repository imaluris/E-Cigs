package it.contrader.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.factory.Mappers;

import java.util.List;

public interface IMapper <DTO,Entity>{
    Entity toEntity(DTO dto);
    DTO toDTO(Entity entity);
    List<Entity> toEntityList(List<DTO> dtoList);
    List<DTO> toDTOList(List<Entity> entityList);
}
