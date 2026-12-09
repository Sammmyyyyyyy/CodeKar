package com.codekar.backend.dto;

import com.codekar.backend.enums.Language;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class CreateSubmissionDTO {

    @Enumerated(EnumType.STRING)
    @NotNull(message = "language is required")
    private Language language;

    @NotBlank(message = "code is required")
    private String code;
}
