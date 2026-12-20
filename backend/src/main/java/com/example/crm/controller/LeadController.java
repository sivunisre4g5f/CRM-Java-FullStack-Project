package com.example.crm.controller;
import com.example.crm.entity.Lead;
import com.example.crm.repository.LeadRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@RestController
@RequestMapping("/api/leads")
public class LeadController {
 private final LeadRepository repository;
 public LeadController(LeadRepository repository) { this.repository=repository; }
 @GetMapping public List<Lead> all() { return repository.findAll(); }
 @GetMapping("/<built-in function id>") public Lead one(@PathVariable Long id) {
  return repository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Lead not found"));
 }
 @PostMapping @ResponseStatus(HttpStatus.CREATED) public Lead create(@RequestBody Lead item) {
  item.setId(null); return repository.save(item);
 }
 @PutMapping("/<built-in function id>") public Lead update(@PathVariable Long id, @RequestBody Lead item) {
  if (!repository.existsById(id)) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Lead not found");
  item.setId(id); return repository.save(item);
 }
 @DeleteMapping("/<built-in function id>") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id) {
  if (!repository.existsById(id)) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Lead not found");
  repository.deleteById(id);
 }
}
