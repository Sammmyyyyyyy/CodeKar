package com.codekar.backend.controller.testing;

import com.codekar.backend.dto.onlinecompiler.CodeExecutionRequestDTO;
import com.codekar.backend.dto.onlinecompiler.CodeExecutionResponseDTO;
import com.codekar.backend.service.CodeExecutionService;
import jakarta.persistence.SqlResultSetMapping;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import lombok.Value;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/code")
@AllArgsConstructor
public class OnlineCompilerController {
    private final CodeExecutionService codeExecutionService;

    @PostMapping("/run")
    public CodeExecutionResponseDTO execute(@Valid @RequestBody CodeExecutionRequestDTO codeExecutionRequestDTO){
        return codeExecutionService.getExecutionResult(codeExecutionRequestDTO);
    }
}
