package com.codekar.backend.service;

import com.codekar.backend.dto.submission.CreateSubmissionDTO;
import com.codekar.backend.dto.submission.SubmissionListItemDTO;
import com.codekar.backend.dto.submission.SubmissionResponseDTO;
import com.codekar.backend.entity.ProblemEntity;
import com.codekar.backend.entity.SubmissionEntity;
import com.codekar.backend.entity.UserEntity;
import com.codekar.backend.enums.Verdict;
import com.codekar.backend.exception.ResourceNotFoundException;
import com.codekar.backend.repository.ProblemRepository;
import com.codekar.backend.repository.SubmissionRepository;
import com.codekar.backend.repository.UserRepository;
import lombok.AllArgsConstructor;
import org.springframework.security.provisioning.JdbcUserDetailsManager;
import org.springframework.stereotype.Service;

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
    private final JudgingService judgingService;

    public List<SubmissionListItemDTO> getMySubmissions(String userName) {

        //as JWT is not implemented so always fetching user with id 1 for mySubmissions
        UserEntity user = userRepository.findByUsername(userName);

        List<SubmissionEntity> list = submissionRepository.findByUserEntity(user);

        List<SubmissionListItemDTO> mySubmissionsListDTO = new ArrayList<>();

        for(SubmissionEntity submissionEntity : list){
            mySubmissionsListDTO
                    .add(SubmissionListItemDTO.builder()
                            .id(submissionEntity.getId())
                            .language(submissionEntity.getLanguage())
                            .verdict(submissionEntity.getVerdict())
                            .timeMs(submissionEntity.getRuntimeMs())
                            .memoryMs(submissionEntity.getMemoryKb())
                            .createdAt(submissionEntity.getCreatedAt())
                            .build());
        }

        return mySubmissionsListDTO;
    }

    public SubmissionResponseDTO createSubmission(CreateSubmissionDTO createSubmissionDTO , String slug, String userName) {
        ProblemEntity problem = problemRepository.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Problem with the slug " + slug + " does not exists"));
        UserEntity user = userRepository.findByUsername(userName);

        //verdict and time and memory just demo data actual judge0 se aayega !
        SubmissionEntity submissionEntity = SubmissionEntity.builder()
                .userEntity(user)
                .problemEntity(problem)
                .language(createSubmissionDTO.getLanguage())
                .code(createSubmissionDTO.getCode())
                .verdict(Verdict.PENDING)
                .createdAt(LocalDateTime.now())
                .build();

        submissionRepository.save(submissionEntity);

        return convertSubmissionEntitytoSubmissionResponseDTO(judgingService.judgeSubmission(submissionEntity.getId()));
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
        return convertSubmissionEntitytoSubmissionResponseDTO(submissionEntity);

    }
    public SubmissionResponseDTO convertSubmissionEntitytoSubmissionResponseDTO(SubmissionEntity submissionEntity){
        return SubmissionResponseDTO.builder()
                .id(submissionEntity.getId())
                .problemSlug(submissionEntity.getProblemEntity().getSlug())
                .language(submissionEntity.getLanguage())
                .code(submissionEntity.getCode())
                .verdict(submissionEntity.getVerdict())
                .runtimeMs(submissionEntity.getRuntimeMs())
                .memoryKb(submissionEntity.getMemoryKb())
                .createdAt(submissionEntity.getCreatedAt())
                .build();
    }
}
