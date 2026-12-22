package com.codekar.backend.dto.onlinecompiler;

import com.fasterxml.jackson.annotation.JsonProperty;

public record CodeExecutionResponseDTO(
        String output,
        String error,
        String status,
        @JsonProperty("exit_code")
                Integer exitCode,
        String signal,
        Boolean truncated,
        String time,
        String total,
        String memory
){}


