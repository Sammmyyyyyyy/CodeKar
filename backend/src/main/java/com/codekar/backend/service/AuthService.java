package com.codekar.backend.service;

import com.codekar.backend.dto.RegisterRequestDTO;
import com.codekar.backend.dto.UserResponseDTO;
import com.codekar.backend.entity.UserEntity;
import com.codekar.backend.repository.UserRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(UserRepository userRepository , PasswordEncoder passwordEncoder){
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public UserResponseDTO register(@Valid RegisterRequestDTO registerRequestDTO) {

        //checking for already existing email

        if(userRepository.existsByEmail(registerRequestDTO.getEmail())){
            throw new ResponseStatusException(HttpStatus.CONFLICT , "Email already exists");
        }
        //checking for already existing username

        if(userRepository.existsByUsername(registerRequestDTO.getUsername())){
            throw new ResponseStatusException(HttpStatus.CONFLICT , "Username already exists");
        }

        //create new user

        UserEntity user = new UserEntity();
        user.setEmail(registerRequestDTO.getEmail());
        user.setUsername(registerRequestDTO.getUsername());

        //hash password and save in user

        user.setPassword(passwordEncoder.encode(registerRequestDTO.getPassword()));

        //save user

        userRepository.save(user);

        return new UserResponseDTO(user.getId() , user.getUsername() , user.getEmail() , user.getRating());
    }
}
