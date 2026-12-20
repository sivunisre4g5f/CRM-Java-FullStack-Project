package com.example.crm.entity;
import jakarta.persistence.*;
import java.time.LocalDate;
import java.math.BigDecimal;

@Entity
@Table(name="contacts")
public class Contact {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;

 @Column(nullable=false) private String firstName;
 private String lastName; private String email; private String phone; private String designation;
 @ManyToOne(optional=false) @JoinColumn(name="company_id") private Company company;

 public Contact() {}
 public Long getId() { return id; }
 public void setId(Long id) { this.id=id; }
 public String getFirstName() { return firstName; }
 public void setFirstName(String firstName) { this.firstName = firstName; }
 public String getLastName() { return lastName; }
 public void setLastName(String lastName) { this.lastName = lastName; }
 public String getEmail() { return email; }
 public void setEmail(String email) { this.email = email; }
 public String getPhone() { return phone; }
 public void setPhone(String phone) { this.phone = phone; }
 public String getDesignation() { return designation; }
 public void setDesignation(String designation) { this.designation = designation; }
 public Company getCompany() { return company; }
 public void setCompany(Company company) { this.company = company; }
}
