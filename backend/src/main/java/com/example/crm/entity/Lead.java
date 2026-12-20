package com.example.crm.entity;
import jakarta.persistence.*;
import java.time.LocalDate;
import java.math.BigDecimal;

@Entity
@Table(name="leads")
public class Lead {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;

 @Column(nullable=false) private String title;
 private String source; private String status="NEW"; private String rating;
 @Column(columnDefinition="TEXT") private String notes;
 @ManyToOne(optional=false) @JoinColumn(name="company_id") private Company company;
 @ManyToOne @JoinColumn(name="contact_id") private Contact contact;

 public Lead() {}
 public Long getId() { return id; }
 public void setId(Long id) { this.id=id; }
 public String getTitle() { return title; }
 public void setTitle(String title) { this.title = title; }
 public String getSource() { return source; }
 public void setSource(String source) { this.source = source; }
 public String getStatus() { return status; }
 public void setStatus(String status) { this.status = status; }
 public String getRating() { return rating; }
 public void setRating(String rating) { this.rating = rating; }
 public String getNotes() { return notes; }
 public void setNotes(String notes) { this.notes = notes; }
 public Company getCompany() { return company; }
 public void setCompany(Company company) { this.company = company; }
 public Contact getContact() { return contact; }
 public void setContact(Contact contact) { this.contact = contact; }
}
