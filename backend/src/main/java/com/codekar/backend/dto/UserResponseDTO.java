package com.codekar.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import org.springframework.boot.context.properties.bind.DefaultValue;

@AllArgsConstructor
@Getter
public class UserResponseDTO {
    private Long id;
    private String email;
    private String username;
    private Double rating;
}
