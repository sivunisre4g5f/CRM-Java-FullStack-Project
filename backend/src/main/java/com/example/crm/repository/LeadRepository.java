package com.example.crm.repository;
import com.example.crm.entity.Lead;
import org.springframework.data.jpa.repository.JpaRepository;
public interface LeadRepository extends JpaRepository<Lead, Long> {}
