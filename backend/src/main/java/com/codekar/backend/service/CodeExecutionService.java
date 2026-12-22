package com.codekar.backend.service;

import com.codekar.backend.client.OnlineCompilerClient;
import com.codekar.backend.dto.onlinecompiler.CodeExecutionRequestDTO;
import com.codekar.backend.dto.onlinecompiler.CodeExecutionResponseDTO;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class CodeExecutionService {
    private final OnlineCompilerClient onlineCompilerClient;

    public CodeExecutionResponseDTO getExecutionResult(CodeExecutionRequestDTO codeExecutionRequestDTO){
        return onlineCompilerClient.getExecutionResult(codeExecutionRequestDTO);
    }
}
