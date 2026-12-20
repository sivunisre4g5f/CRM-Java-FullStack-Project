package com.example.crm.entity;
import jakarta.persistence.*;
import java.time.LocalDate;
import java.math.BigDecimal;

@Entity
@Table(name="opportunities")
public class Opportunity {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;

 @Column(nullable=false) private String name;
 @Column(precision=14, scale=2) private BigDecimal amount=BigDecimal.ZERO;
 private String stage="PROSPECTING";
 private Integer probability=10;
 private LocalDate expectedCloseDate;
 @ManyToOne(optional=false) @JoinColumn(name="lead_id") private Lead lead;

 public Opportunity() {}
 public Long getId() { return id; }
 public void setId(Long id) { this.id=id; }
 public String getName() { return name; }
 public void setName(String name) { this.name = name; }
 public BigDecimal getAmount() { return amount; }
 public void setAmount(BigDecimal amount) { this.amount = amount; }
 public String getStage() { return stage; }
 public void setStage(String stage) { this.stage = stage; }
 public Integer getProbability() { return probability; }
 public void setProbability(Integer probability) { this.probability = probability; }
 public LocalDate getExpectedCloseDate() { return expectedCloseDate; }
 public void setExpectedCloseDate(LocalDate expectedCloseDate) { this.expectedCloseDate = expectedCloseDate; }
 public Lead getLead() { return lead; }
 public void setLead(Lead lead) { this.lead = lead; }
}
