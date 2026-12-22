package com.codekar.backend.dto.onlinecompiler;

import lombok.Data;

@Data
public class CodeExecutionRequestDTO {
    String compiler;
    String code;
    String input;
}
