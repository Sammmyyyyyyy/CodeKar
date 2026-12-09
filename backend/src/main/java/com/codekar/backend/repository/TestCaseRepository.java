package com.codekar.backend.repository;

import com.codekar.backend.entity.TestCaseEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TestCaseRepository extends JpaRepository<TestCaseEntity , Long> {

}
