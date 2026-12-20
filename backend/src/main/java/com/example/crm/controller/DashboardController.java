package com.example.crm.controller;
import com.example.crm.repository.*;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
 private final CompanyRepository companies; private final ContactRepository contacts;
 private final LeadRepository leads; private final ActivityRepository activities;
 private final OpportunityRepository opportunities;
 public DashboardController(CompanyRepository c, ContactRepository ct, LeadRepository l, ActivityRepository a, OpportunityRepository o) {
  companies=c; contacts=ct; leads=l; activities=a; opportunities=o;
 }
 @GetMapping public Map<String,Object> stats() {
  return Map.of("companies",companies.count(),"contacts",contacts.count(),"leads",leads.count(),
   "activities",activities.count(),"opportunities",opportunities.count(),
   "openActivities",activities.findAll().stream().filter(a -> !a.isCompleted()).count(),
   "pipelineValue",opportunities.findAll().stream().filter(o -> !"WON".equalsIgnoreCase(o.getStage()) && !"LOST".equalsIgnoreCase(o.getStage()))
      .map(o -> o.getAmount()==null ? java.math.BigDecimal.ZERO : o.getAmount()).reduce(java.math.BigDecimal.ZERO, java.math.BigDecimal::add));
 }
}
