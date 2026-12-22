package com.codekar.backend.service;

import com.codekar.backend.client.OnlineCompilerClient;
import com.codekar.backend.dto.onlinecompiler.CodeExecutionRequestDTO;
import com.codekar.backend.dto.onlinecompiler.CodeExecutionResponseDTO;
import com.codekar.backend.entity.SubmissionEntity;
import com.codekar.backend.entity.TestCaseEntity;
import com.codekar.backend.enums.Verdict;
import com.codekar.backend.exception.ResourceNotFoundException;
import com.codekar.backend.repository.SubmissionRepository;
import com.codekar.backend.repository.TestCaseRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
public class JudgingService {
    private final TestCaseRepository testCaseRepository;
    private final OnlineCompilerClient onlineCompilerClient;
    private final SubmissionRepository submissionRepository;
    private final CompilerMapping compilerMapping;

    public SubmissionEntity judgeSubmission(Long submissionId){
        SubmissionEntity submissionEntity = submissionRepository.findById(submissionId).orElseThrow(() -> new ResourceNotFoundException("Submission with Id " + submissionId + " does not exists"));
        List<TestCaseEntity> testCases = testCaseRepository.findByProblemEntity_IdOrderByOrderNoAsc(submissionEntity.getProblemEntity().getId());
        if(testCases.isEmpty()){
            throw new RuntimeException("No test cases found");
        }

        String code = submissionEntity.getCode();
        String compiler = compilerMapping.getCompilerId(submissionEntity.getLanguage());

        Verdict finalVerdict = Verdict.ACCEPTED;

        int totalRuntimeMs = 0;
        int maxMemoryKb = 0;

        for(TestCaseEntity testCase : testCases){
            String input = testCase.getInput();
            CodeExecutionResponseDTO response = onlineCompilerClient.getExecutionResult(new CodeExecutionRequestDTO(compiler , code , input));

            if (response == null) {
                throw new RuntimeException("Compiler API returned empty response");
            }

            if (!"success".equalsIgnoreCase(response.status())) {
                throw new RuntimeException(
                        "Compiler API failed: " + response.error()
                );
            }

            if (response.exitCode() == null || response.exitCode() != 0) {

                finalVerdict = Verdict.RUNTIME_ERROR;
                break;
            }

            String actualOutput = normalizeOutput(response.output());
            String expectedOutput = normalizeOutput(testCase.getExpectedOutput());

            if(!actualOutput.equals(expectedOutput)){
                finalVerdict = Verdict.WRONG_ANSWER;
                break;
            }

            if(response.time() != null) totalRuntimeMs += (int) Math.ceil(Double.parseDouble(response.time())*1000);

            if(response.memory() != null){
                maxMemoryKb = Math.max(maxMemoryKb , Integer.parseInt(response.memory()));
            }

        }
        submissionEntity.setMemoryKb(maxMemoryKb);
        submissionEntity.setRuntimeMs(totalRuntimeMs);
        submissionEntity.setVerdict(finalVerdict);
        return submissionRepository.save(submissionEntity);
    }

    private String normalizeOutput(String output) {

        if (output == null) {
            return "";
        }

        return output.trim().replace("\r\n", "\n");
    }

}
