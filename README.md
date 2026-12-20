# CRM – Customer Relationship & Sales Lead Management System

A full-stack academic CRM project using Java 17, Spring Boot 3, Angular 17 and MySQL 8.

## Modules
- Company management
- Contact management
- Lead management
- Activity / follow-up management
- Opportunity management
- Dashboard statistics

## Prerequisites
- JDK 17+
- Maven 3.8+
- Node.js 18.13+ and npm
- Angular CLI 17 (`npm install -g @angular/cli@17`)
- MySQL 8+

## 1. Create the database
Run `database/schema.sql` in MySQL Workbench or the MySQL CLI. The script creates `crm_db`.
The backend uses `root` / `root` by default. Change these in `backend/src/main/resources/application.properties`
or set `DB_USERNAME` and `DB_PASSWORD` environment variables.

## 2. Run the backend
```bash
cd backend
mvn spring-boot:run
```
Backend base URL: `http://localhost:8080/api`

## 3. Run the Angular frontend
In another terminal:
```bash
cd frontend
npm install
npm start
```
Open `http://localhost:4200`.

## API endpoints
| Resource | Endpoint |
|---|---|
| Companies | `/api/companies` |
| Contacts | `/api/contacts` |
| Leads | `/api/leads` |
| Activities | `/api/activities` |
| Opportunities | `/api/opportunities` |
| Dashboard | `/api/dashboard` |

Each resource supports GET (list), GET `/{id}`, POST, PUT `/{id}`, and DELETE `/{id}`.

## Example relationship payloads
A Contact references a Company:
```json
{"firstName":"Asha","lastName":"Rao","email":"asha@example.com","phone":"9876543210","designation":"Manager","company":{"id":1}}
```
A Lead references a Company and optionally a Contact:
```json
{"title":"Website redesign enquiry","source":"WEBSITE","status":"NEW","rating":"WARM","notes":"Interested in a proposal","company":{"id":1},"contact":{"id":1}}
```
An Activity references a Lead:
```json
{"type":"CALL","subject":"Introductory call","dueDate":"2026-12-22","completed":false,"outcome":"","notes":"Discuss requirements","lead":{"id":1}}
```
An Opportunity references a Lead:
```json
{"name":"Website redesign deal","amount":125000.00,"stage":"QUALIFICATION","probability":30,"expectedCloseDate":"2027-02-15","lead":{"id":1}}
```

## Important notes
- The UI is a functional academic starter: it supports listing, adding, editing and deleting records for all five resources.
- Company/contact/lead deletion may be rejected by MySQL when dependent records exist. This protects referential integrity.
- The app intentionally does not include login/security because that is outside the stated assignment scope.
- Before submission, change database credentials, add your own sample data, test every workflow, and review the code so every team member can explain it.
