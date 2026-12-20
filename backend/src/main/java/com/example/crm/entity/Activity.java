package com.example.crm.entity;
import jakarta.persistence.*;
import java.time.LocalDate;
import java.math.BigDecimal;

@Entity
@Table(name="activities")
public class Activity {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;

 @Column(nullable=false) private String type;
 @Column(nullable=false) private String subject;
 private LocalDate dueDate;
 private boolean completed=false;
 private String outcome;
 @Column(columnDefinition="TEXT") private String notes;
 @ManyToOne(optional=false) @JoinColumn(name="lead_id") private Lead lead;

 public Activity() {}
 public Long getId() { return id; }
 public void setId(Long id) { this.id=id; }
 public String getType() { return type; }
 public void setType(String type) { this.type = type; }
 public String getSubject() { return subject; }
 public void setSubject(String subject) { this.subject = subject; }
 public LocalDate getDueDate() { return dueDate; }
 public void setDueDate(LocalDate dueDate) { this.dueDate = dueDate; }
 public boolean isCompleted() { return completed; }
 public void setCompleted(boolean completed) { this.completed = completed; }
 public String getOutcome() { return outcome; }
 public void setOutcome(String outcome) { this.outcome = outcome; }
 public String getNotes() { return notes; }
 public void setNotes(String notes) { this.notes = notes; }
 public Lead getLead() { return lead; }
 public void setLead(Lead lead) { this.lead = lead; }
}
