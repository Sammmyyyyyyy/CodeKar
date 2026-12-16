package com.codekar.backend.service;

import com.codekar.backend.dto.CreateSubmissionDTO;
import com.codekar.backend.dto.SubmissionListItemDTO;
import com.codekar.backend.dto.SubmissionResponseDTO;
import com.codekar.backend.entity.ProblemEntity;
import com.codekar.backend.entity.SubmissionEntity;
import com.codekar.backend.entity.UserEntity;
import com.codekar.backend.enums.Verdict;
import com.codekar.backend.exception.ResourceNotFoundException;
import com.codekar.backend.repository.ProblemRepository;
import com.codekar.backend.repository.SubmissionRepository;
import com.codekar.backend.repository.UserRepository;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

@Service
@AllArgsConstructor
public class SubmissionService {

    private final UserRepository userRepository;
    private final SubmissionRepository submissionRepository;
    private final ProblemRepository problemRepository;
    public List<SubmissionListItemDTO> getMySubmissions() {

        //as JWT is not implemented so always fetching user with id 1 for mySubmissions
        UserEntity user = userRepository.findById(1L).orElseThrow(() -> new ResourceNotFoundException("User with id 1 not found"));

        List<SubmissionEntity> list = submissionRepository.findByUserId(user.getId());

        List<SubmissionListItemDTO> mySubmissionsListDTO = new ArrayList<>();

        for(SubmissionEntity submissionEntity : list){
            mySubmissionsListDTO
                    .add(SubmissionListItemDTO.builder()
                            .id(submissionEntity.getId())
                            .language(submissionEntity.getLanguage())
                            .verdict(submissionEntity.getVerdict())
                            .timeMs(submissionEntity.getRuntimeMs())
                            .memoryMs(submissionEntity.getRuntimeMs())
                            .createdAt(submissionEntity.getMemoryKb())
                            .build());
        }

        return mySubmissionsListDTO;
    }

    public CreateSubmissionDTO createSubmission(CreateSubmissionDTO createSubmissionDTO , String slug) {
        ProblemEntity problem = problemRepository.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Problem with the slug " + slug + " does not exists"));
        UserEntity user = userRepository.findById(1L)
                .orElseThrow(() -> new ResourceNotFoundException("User with the id " + 1 + " does not exists"));

        //verdict and time and memory just demo data actual judge0 se aayega !
        SubmissionEntity submissionEntity = SubmissionEntity.builder()
                .userEntity(user)
                .problemEntity(problem)
                .language(createSubmissionDTO.getLanguage())
                .Code(createSubmissionDTO.getCode())
                .verdict(Verdict.PENDING)
                .runtimeMs(1500)
                .memoryKb(500)
                .createdAt(LocalDateTime.now())
                .build();
        submissionRepository.save(submissionEntity);
        return CreateSubmissionDTO.builder()
                .language(submissionEntity.getLanguage())
                .code(submissionEntity.getCode())
                .build();
    }

    public SubmissionResponseDTO getById(Long id) {

        //check if yeh submission current user ka hai ya nhi

        UserEntity user = userRepository.findById(1L)
                .orElseThrow(() -> new ResourceNotFoundException("User with id " + id + " does not exists"));

        SubmissionEntity submissionEntity = submissionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Submission with id " + id + " does not exists"));

        if(!Objects.equals(user.getId(), submissionEntity.getUserEntity().getId())){
            throw new ResourceNotFoundException("Submission not found with id: " + id);
        }
        return SubmissionResponseDTO.builder()
                .id(submissionEntity.getId())
                .problemSlug(submissionEntity.getCode())
                .language(submissionEntity.getLanguage())
                .code(submissionEntity.getCode())
                .verdict(submissionEntity.getVerdict())
                .runtimeMs(submissionEntity.getRuntimeMs())
                .memoryKb(submissionEntity.getMemoryKb())
                .createdAt(submissionEntity.getCreatedAt()).build();

    }
}
