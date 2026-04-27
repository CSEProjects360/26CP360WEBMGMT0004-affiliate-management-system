# ER Diagram

This ER diagram describes the main database relationships for Affiliate Management System.

```mermaid
erDiagram
  USERS ||--o{ AUDIT_LOGS : performs
  USERS ||--o{ DOMAIN_ITEMS : manages
  DOMAIN_ITEMS ||--o{ AUDIT_LOGS : tracks
  USERS {
    uuid id
    string name
    string email
    string role
  }
  DOMAIN_ITEMS {
    uuid id
    string entityName
    json payload
    string status
  }
  AUDIT_LOGS {
    uuid id
    string action
    string entity
    datetime createdAt
  }
```

## Domain Mapping

The data model includes users, roles, audit logs, and domain collections for Affiliate Customers, Affiliate Leads, Affiliate Deals, Affiliate Interactions, Affiliate Campaigns. Key fields include Affiliate Customers with Affiliate Customer Code, Affiliate Customer Name, Affiliate Category, Business / CRM Management Owner, Affiliate Customer Status, Affiliate Customer Code, Affiliate Company Name, Affiliate Industry; Affiliate Leads with Affiliate Lead Code, Affiliate Lead Name, Affiliate Category, Business / CRM Management Owner, Affiliate Lead Status, Affiliate Lead Code, Affiliate Lead Source, Affiliate Lead Score; Affiliate Deals with Affiliate Deal Code, Affiliate Deal Name, Affiliate Category, Business / CRM Management Owner, Affiliate Deal Status, Affiliate Deal Number, Affiliate Deal Value, Affiliate Deal Stage; Affiliate Interactions with Affiliate Interaction Code, Affiliate Interaction Name, Affiliate Category, Business / CRM Management Owner, Affiliate Interaction Status, Affiliate Interaction Number, Affiliate Channel, Affiliate Follow-up Date; Affiliate Campaigns with Affiliate Campaign Code, Affiliate Campaign Name, Affiliate Category, Business / CRM Management Owner, Affiliate Campaign Status, Affiliate Campaign Code, Affiliate Budget, Affiliate Conversion Rate.

## Entity Field Summary

- Affiliate Customers: Affiliate Customer Code, Affiliate Customer Name, Affiliate Category, Business / CRM Management Owner, Affiliate Customer Status, Affiliate Customer Code, Affiliate Company Name, Affiliate Industry
- Affiliate Leads: Affiliate Lead Code, Affiliate Lead Name, Affiliate Category, Business / CRM Management Owner, Affiliate Lead Status, Affiliate Lead Code, Affiliate Lead Source, Affiliate Lead Score
- Affiliate Deals: Affiliate Deal Code, Affiliate Deal Name, Affiliate Category, Business / CRM Management Owner, Affiliate Deal Status, Affiliate Deal Number, Affiliate Deal Value, Affiliate Deal Stage
- Affiliate Interactions: Affiliate Interaction Code, Affiliate Interaction Name, Affiliate Category, Business / CRM Management Owner, Affiliate Interaction Status, Affiliate Interaction Number, Affiliate Channel, Affiliate Follow-up Date
- Affiliate Campaigns: Affiliate Campaign Code, Affiliate Campaign Name, Affiliate Category, Business / CRM Management Owner, Affiliate Campaign Status, Affiliate Campaign Code, Affiliate Budget, Affiliate Conversion Rate
