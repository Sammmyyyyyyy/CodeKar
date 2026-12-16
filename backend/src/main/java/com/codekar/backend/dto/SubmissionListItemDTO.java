package com.codekar.backend.dto;

import com.codekar.backend.enums.Language;
import com.codekar.backend.enums.Verdict;
import lombok.Builder;

@Builder
public class SubmissionListItemDTO {
    private Long id;
    private Language language;
    private Verdict verdict;
    private Integer timeMs;
    private Integer memoryMs;
    private Integer createdAt;
}
