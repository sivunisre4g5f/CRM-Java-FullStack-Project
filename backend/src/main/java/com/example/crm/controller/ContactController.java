package com.example.crm.controller;
import com.example.crm.entity.Contact;
import com.example.crm.repository.ContactRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@RestController
@RequestMapping("/api/contacts")
public class ContactController {
 private final ContactRepository repository;
 public ContactController(ContactRepository repository) { this.repository=repository; }
 @GetMapping public List<Contact> all() { return repository.findAll(); }
 @GetMapping("/<built-in function id>") public Contact one(@PathVariable Long id) {
  return repository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Contact not found"));
 }
 @PostMapping @ResponseStatus(HttpStatus.CREATED) public Contact create(@RequestBody Contact item) {
  item.setId(null); return repository.save(item);
 }
 @PutMapping("/<built-in function id>") public Contact update(@PathVariable Long id, @RequestBody Contact item) {
  if (!repository.existsById(id)) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Contact not found");
  item.setId(id); return repository.save(item);
 }
 @DeleteMapping("/<built-in function id>") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id) {
  if (!repository.existsById(id)) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Contact not found");
  repository.deleteById(id);
 }
}
