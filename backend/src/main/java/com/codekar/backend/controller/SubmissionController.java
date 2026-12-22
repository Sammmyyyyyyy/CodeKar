package com.codekar.backend.controller;

import com.codekar.backend.dto.submission.CreateSubmissionDTO;
import com.codekar.backend.dto.submission.SubmissionListItemDTO;
import com.codekar.backend.dto.submission.SubmissionResponseDTO;
import com.codekar.backend.repository.ProblemRepository;
import com.codekar.backend.repository.SubmissionRepository;
import com.codekar.backend.service.SubmissionService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("api/")
@AllArgsConstructor
public class SubmissionController {
    private final ProblemRepository problemRepository;
    private final SubmissionRepository submissionRepository;
    private final SubmissionService submissionService;

    @GetMapping("/users/me/submissions")
    ResponseEntity<List<SubmissionListItemDTO>> getMySubmissions(Authentication authentication){
        String userName = (String) authentication.getPrincipal();
        return new ResponseEntity<>(submissionService.getMySubmissions(userName) , HttpStatus.OK);
    }

    @PostMapping("problems/{slug}/submissions")
    ResponseEntity<SubmissionResponseDTO> createSubmission(@PathVariable String slug , @RequestBody CreateSubmissionDTO createSubmissionDTO , Authentication authentication){
        String username = (String) authentication.getPrincipal();
        return new ResponseEntity<>(submissionService.createSubmission(createSubmissionDTO , slug , username) , HttpStatus.CREATED);
    }

    @GetMapping("submissions/{id}")
    ResponseEntity<SubmissionResponseDTO> getSubmissionById(@PathVariable Long id){
        return new ResponseEntity<>(submissionService.getById(id) , HttpStatus.OK);
    }

}
