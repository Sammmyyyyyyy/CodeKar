package com.codekar.backend.service;

import com.codekar.backend.dto.AdminTestCaseResponseDTO;
import com.codekar.backend.dto.CreateTestCaseDTO;
import com.codekar.backend.entity.ProblemEntity;
import com.codekar.backend.entity.TestCaseEntity;
import com.codekar.backend.exception.ResourceNotFoundException;
import com.codekar.backend.repository.ProblemRepository;
import com.codekar.backend.repository.TestCaseRepository;
import jakarta.transaction.Transactional;
import jakarta.validation.Valid;
import lombok.Setter;
import org.hibernate.sql.results.graph.entity.AbstractDiscriminatedEntityResultGraphNode;
import org.hibernate.validator.internal.constraintvalidators.bv.number.bound.decimal.AbstractDecimalMinValidator;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class TestCaseService {
    private final ProblemRepository problemRepository;
    private final TestCaseRepository testCaseRepository;
    public TestCaseService(ProblemRepository problemRepository , TestCaseRepository testCaseService){
        this.problemRepository = problemRepository;
        this.testCaseRepository = testCaseService;
    }

    @Transactional
    public AdminTestCaseResponseDTO createTestCase(@Valid CreateTestCaseDTO createTestCaseDTO, String slug) {
        ProblemEntity problem = problemRepository.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Problem with this slug doesn't exist"));

        int nextOrderNo = testCaseRepository.findMaxOrderNoByProblemId(problem.getId()) + 1;


        TestCaseEntity testCaseEntity = TestCaseEntity.builder()
                .problemEntity(problem)
                .input(createTestCaseDTO.getInput())
                .expectedOutput(createTestCaseDTO.getExptected_output())
                .isSample(createTestCaseDTO.getIsSample())
                .orderNo(nextOrderNo)
                .build();

        testCaseRepository.save(testCaseEntity);
        return AdminTestCaseResponseDTO.builder().id(testCaseEntity.getId()).input(testCaseEntity.getInput()).expected_output(testCaseEntity.getExpectedOutput()).isSample(testCaseEntity.getIsSample()).problem_id(testCaseEntity.getProblemEntity().getId()).orderNo(testCaseEntity.getOrderNo()).build();
    }

    @Transactional
    public AdminTestCaseResponseDTO updateTestCase(@Valid CreateTestCaseDTO createTestCaseDTO, String slug, Long id) {
        TestCaseEntity testCase = testCaseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("TestCase with this id does not exists"));
        ProblemEntity problem = problemRepository.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Problem with this slug does not exists"));

        testCase.setExpectedOutput(createTestCaseDTO.getExptected_output());
        testCase.setInput(createTestCaseDTO.getInput());
        testCase.setIsSample(createTestCaseDTO.getIsSample());
        testCase.setProblemEntity(problem);
        testCase.setOrderNo(createTestCaseDTO.getOrderNo());

        testCaseRepository.save(testCase);

        return AdminTestCaseResponseDTO.builder()
                .id(testCase.getId())
                .input(testCase.getInput())
                .expected_output(testCase.getExpectedOutput())
                .isSample(testCase.getIsSample())
                .problem_id(testCase.getProblemEntity().getId())
                .orderNo(testCase.getOrderNo())
                .build();
    }

    public void deleteTestCase(@PathVariable String slug , @PathVariable Long id){
        TestCaseEntity testCaseEntity = testCaseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("TestCase with this id does not exists"));

        if(!testCaseEntity.getProblemEntity().getSlug().equals(slug)){
            throw new ResourceNotFoundException("TestCase with id " + id + " does not belong to problem " + slug);
        }

        testCaseRepository.delete(testCaseEntity);
    }

    public List<AdminTestCaseResponseDTO> getAllTestCase(String slug) {
        ProblemEntity problem = problemRepository.findBySlug(slug).orElseThrow(() -> new ResourceNotFoundException("Problem with this slug does not exists"));
        List<TestCaseEntity> allTestCases =testCaseRepository.findByProblemIdOrderByOrderNoAsc(problem.getId());
        List<AdminTestCaseResponseDTO> allTestCasesDTO = new ArrayList<>();
        for(TestCaseEntity testCase : allTestCases){
            allTestCasesDTO.add(AdminTestCaseResponseDTO.builder()
                    .id(testCase.getId())
                    .input(testCase.getInput())
                    .expected_output(testCase.getExpectedOutput())
                    .isSample(testCase.getIsSample())
                    .problem_id(testCase.getProblemEntity().getId())
                    .orderNo(testCase.getOrderNo())
                    .build());
        }

        return allTestCasesDTO;
        
    }
}
