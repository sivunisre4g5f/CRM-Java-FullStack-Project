package com.example.crm.repository;
import com.example.crm.entity.Opportunity;
import org.springframework.data.jpa.repository.JpaRepository;
public interface OpportunityRepository extends JpaRepository<Opportunity, Long> {}
