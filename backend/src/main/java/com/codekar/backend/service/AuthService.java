package com.codekar.backend.service;

import com.codekar.backend.dto.LoginRequestDTO;
import com.codekar.backend.dto.LoginResponseDTO;
import com.codekar.backend.dto.RegisterRequestDTO;
import com.codekar.backend.dto.UserResponseDTO;
import com.codekar.backend.entity.UserEntity;
import com.codekar.backend.repository.UserRepository;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.net.Authenticator;

@Service
@AllArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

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

    public LoginResponseDTO login(@Valid LoginRequestDTO loginRequestDTO) {

        //yeh authenticationmanager same vohi karega jo tu soch rha hai ki data base se check !
        Authentication authentication = authenticationManager
            .authenticate(
                    new UsernamePasswordAuthenticationToken(
                            loginRequestDTO.getUsername() ,
                            loginRequestDTO.getPassword()));

        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        String token = jwtService.generateToken(userDetails);
        return new LoginResponseDTO(token , userDetails.getUsername());
    }
}
