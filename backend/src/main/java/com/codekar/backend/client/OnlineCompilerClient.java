package com.codekar.backend.client;

import com.codekar.backend.dto.onlinecompiler.CodeExecutionRequestDTO;
import com.codekar.backend.dto.onlinecompiler.CodeExecutionResponseDTO;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.client.RestClient;


@Component
public class OnlineCompilerClient {
    private final RestClient restClient;

    public OnlineCompilerClient(RestClient restClient){
        this.restClient = restClient;
    }

    @Value("${onlinecompiler.API_KEY}")
    private String apikey;

    public CodeExecutionResponseDTO getExecutionResult(CodeExecutionRequestDTO codeExecutionRequestDTO){
//        String response = restClient.post()
//                .uri("/api/run-code-sync/")
//                .header("Authorization",apikey)
//                .contentType(MediaType.APPLICATION_JSON)
//                .body(codeExecutionRequestDTO)
//                .retrieve()
//                .body(String.class);
//        System.out.println("API RAW RESPONSE :" + response);

        return restClient.post()
                .uri("/api/run-code-sync/")
                .header("Authorization",apikey)
                .contentType(MediaType.APPLICATION_JSON)
                .body(codeExecutionRequestDTO)
                .retrieve()
                .body(CodeExecutionResponseDTO.class);
    }
}
