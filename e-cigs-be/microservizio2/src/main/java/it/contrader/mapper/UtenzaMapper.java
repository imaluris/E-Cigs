package it.contrader.mapper;

import it.contrader.dto.ShopDTO;
import it.contrader.dto.UserDTO;
import it.contrader.model.Shop;
import it.contrader.model.User;
import org.mapstruct.Mapper;
import org.mapstruct.factory.Mappers;

import java.util.List;
import java.util.Optional;

@Mapper
public interface UtenzaMapper {
    UtenzaMapper INSTANCE = Mappers.getMapper(UtenzaMapper.class);
    User toUser(UserDTO utenza);
    UserDTO toUserDTO(User utenza);


    List<User> toShopList(List<UserDTO> userDTOS);


    List<UserDTO> toUserDTOList(List<User> users);

}

