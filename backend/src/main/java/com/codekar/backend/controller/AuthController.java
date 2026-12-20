package com.codekar.backend.controller;

import com.codekar.backend.dto.LoginRequestDTO;
import com.codekar.backend.dto.RegisterRequestDTO;
import com.codekar.backend.dto.UserResponseDTO;
import com.codekar.backend.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService){
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<UserResponseDTO> register(@Valid @RequestBody RegisterRequestDTO registerRequestDTO){
        UserResponseDTO userResponseDTO = authService.register(registerRequestDTO);
        return new ResponseEntity<>(userResponseDTO , HttpStatus.CREATED);
    }

    @PostMapping("/login")
    public ResponseEntity<UserResponseDTO> login(@Valid @RequestBody LoginRequestDTO loginRequestDTO){
        UserResponseDTO userResponseDTO = authService.login(loginRequestDTO);
        return new ResponseEntity<>(userResponseDTO , HttpStatus.OK);
    }

}
