package it.contrader.service;

import it.contrader.dto.ShopDTO;
import it.contrader.model.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import it.contrader.dao.UserRepository;
import it.contrader.dto.UserDTO;
import it.contrader.mapper.UtenzaMapper;

import java.util.List;

@Service
public class UserService implements ServiceDTO<UserDTO>{
	
	 UtenzaMapper utenzaMapper = UtenzaMapper.INSTANCE;
	 @Autowired
	 UserRepository userRepository;
	
	//LOGIN method

	public UserDTO findByUsernameAndPassword(String username, String password) {
		return utenzaMapper.toUserDTO((userRepository.findByUsernameAndPassword(username, password)));
	}


	@Override
	public Iterable<UserDTO> getAll() {
		return utenzaMapper.toUserDTOList((List<User>) userRepository.findAll());
	}

	@Override
	public UserDTO read(long id) {
		return utenzaMapper.toUserDTO(userRepository.findById(id).get());
	}

	@Override
	public UserDTO insert(UserDTO userDTO) {
		return utenzaMapper.toUserDTO(userRepository.save(utenzaMapper.toUser(userDTO)));
	}

	@Override
	public UserDTO update(UserDTO userDTO) {
		return utenzaMapper.toUserDTO(userRepository.save(utenzaMapper.toUser(userDTO)));
	}

	@Override
	public void delete(long id) {
		userRepository.deleteById(id);
	}

	public UserDTO findLastUser(){
		return utenzaMapper.toUserDTO(userRepository.findLastUser());
	}
}
