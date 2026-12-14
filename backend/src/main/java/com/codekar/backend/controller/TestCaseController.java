package com.codekar.backend.controller;

import com.codekar.backend.service.TestCaseService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("api/testcase")
public class TestCaseController {
    private final TestCaseService testCaseService;

    TestCaseController(TestCaseService testCaseService){
        this.testCaseService = testCaseService;
    }

}
