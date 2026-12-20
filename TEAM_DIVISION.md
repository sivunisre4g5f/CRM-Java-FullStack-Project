# Four-member work allocation

Use module ownership, but review and integrate together.

| Member | Ownership | Required contribution |
|---|---|---|
| Member 1 | Company + Contact | Entity/API/UI, company-contact relationship, validation |
| Member 2 | Lead | Entity/API/UI, lead status/source/rating, company/contact linking |
| Member 3 | Activity | Entity/API/UI, follow-up dates, completion/outcome |
| Member 4 | Opportunity + Dashboard | Entity/API/UI, stages/value, dashboard statistics, integration coordination |

## Shared responsibilities
- All four: agree database schema and API contracts before parallel development.
- All four: review pull requests, test APIs and participate in final demo.
- Rotate code review; Member 4 coordinates integration but is not the only tester.
- Do not commit directly to `main`. Use feature branches and pull requests.

## Suggested four-week plan
1. Week 1: requirements, ER diagram, schema, shared project setup.
2. Week 2: backend entities, repositories, CRUD APIs and Postman tests.
3. Week 3: Angular screens and API integration.
4. Week 4: end-to-end testing, bug fixes, documentation and demonstration.

## Demonstration flow
Create a company → add a contact → create a lead → schedule and complete an activity → create an opportunity → show dashboard totals. Also demonstrate that deletion is prevented when records are referenced.
