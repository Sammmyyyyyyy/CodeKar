package com.codekar.backend.dto.onlinecompiler;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class CodeExecutionRequestDTO {
    String compiler;
    String code;
    String input;
}
