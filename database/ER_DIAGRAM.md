# ER diagram

```mermaid
erDiagram
  COMPANY ||--o{ CONTACT : employs
  COMPANY ||--o{ LEAD : generates
  CONTACT o|--o{ LEAD : associated_with
  LEAD ||--o{ ACTIVITY : has
  LEAD ||--o{ OPPORTUNITY : converts_to

  COMPANY {
    bigint id PK
    string name
    string industry
    string website
    string phone
    string email
    string city
    string status
  }
  CONTACT {
    bigint id PK
    string first_name
    string last_name
    string email
    string phone
    string designation
    bigint company_id FK
  }
  LEAD {
    bigint id PK
    string title
    string source
    string status
    string rating
    bigint company_id FK
    bigint contact_id FK
  }
  ACTIVITY {
    bigint id PK
    string type
    string subject
    date due_date
    boolean completed
    bigint lead_id FK
  }
  OPPORTUNITY {
    bigint id PK
    string name
    decimal amount
    string stage
    int probability
    date expected_close_date
    bigint lead_id FK
  }
```
