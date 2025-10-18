package com.wardapp.repositories;

import com.wardapp.models.SurveySubmission;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SurveySubmissionRepository extends JpaRepository<SurveySubmission, Long> {
}
