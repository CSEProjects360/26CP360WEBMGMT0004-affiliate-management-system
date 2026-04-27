# Affiliate Management System Project Report

Generated on 2026-04-27.

# Synopsis

## Project Title

Affiliate Management System

## Project Category

Management

## Synopsis

Affiliate Management System is a web-based management system designed to help users manage Affiliate Customers, Affiliate Leads, Affiliate Deals, Affiliate Interactions, and Affiliate Campaigns through a secure dashboard, structured CRUD workflows, reports, and audit history.

The project uses the Student Project Factory management template and adapts it for the affiliate domain. It includes domain-specific modules, sample seed data, dashboard statistics, API documentation, and demo credentials so students can run and explain the project confidently.

## Main Features

- Capture Lead: Capture Lead for affiliate management with clear steps, ownership, and audit-ready status updates.
- Convert Deal: Convert Deal for affiliate management with clear steps, ownership, and audit-ready status updates.
- Resolve Customer Request: Resolve Customer Request for affiliate management with clear steps, ownership, and audit-ready status updates.

## Main Modules

- Dashboard
- Affiliate Customers
- Affiliate Leads
- Affiliate Deals
- Affiliate Interactions
- Affiliate Campaigns
- Capture Lead
- Convert Deal
- Resolve Customer Request
- Reports
- Audit Trail

## Technology Stack

- Frontend: React + Tailwind
- Backend: .NET C#
- Database: PostgreSQL
- API Docs: Swagger
- Runtime: Docker Compose

## Domain Entities

- Affiliate Customers: Affiliate Customer Code, Affiliate Customer Name, Affiliate Category, Business / CRM Management Owner, Affiliate Customer Status, Affiliate Customer Code, Affiliate Company Name, Affiliate Industry
- Affiliate Leads: Affiliate Lead Code, Affiliate Lead Name, Affiliate Category, Business / CRM Management Owner, Affiliate Lead Status, Affiliate Lead Code, Affiliate Lead Source, Affiliate Lead Score
- Affiliate Deals: Affiliate Deal Code, Affiliate Deal Name, Affiliate Category, Business / CRM Management Owner, Affiliate Deal Status, Affiliate Deal Number, Affiliate Deal Value, Affiliate Deal Stage
- Affiliate Interactions: Affiliate Interaction Code, Affiliate Interaction Name, Affiliate Category, Business / CRM Management Owner, Affiliate Interaction Status, Affiliate Interaction Number, Affiliate Channel, Affiliate Follow-up Date
- Affiliate Campaigns: Affiliate Campaign Code, Affiliate Campaign Name, Affiliate Category, Business / CRM Management Owner, Affiliate Campaign Status, Affiliate Campaign Code, Affiliate Budget, Affiliate Conversion Rate

## Domain Workflows

- Capture Lead: Add Lead Source -> Assign Owner -> Qualify Need -> Set Follow-up
- Convert Deal: Review Lead -> Prepare Proposal -> Update Stage -> Mark Conversion
- Resolve Customer Request: Open Interaction -> Add Response -> Escalate If Needed -> Close Request

## Demo Access

```txt
Email: admin@example.com
Password: Admin@123
```


---

# Abstract

Affiliate Management System is developed to simplify and digitize the daily operations of a affiliate management environment. Manual record keeping can cause delays, duplicate entries, weak reporting, and difficulty in tracking important activities. This system provides a centralized platform for managing Affiliate Customers, Affiliate Leads, Affiliate Deals, Affiliate Interactions, and Affiliate Campaigns with proper authentication, validation, reports, and audit logs.

The application follows a modular architecture with separate frontend, backend, and database layers. The frontend uses React + Tailwind to provide a clean student-friendly dashboard, while the backend uses .NET C# to expose REST APIs documented through Swagger. PostgreSQL stores structured data such as Affiliate Customers, Affiliate Leads, Affiliate Deals, Affiliate Interactions, and Affiliate Campaigns and configured domain workflows.

The project includes seed data based on domain records with code, title, description, and status, staff users and administrators, and Capture Lead, Convert Deal, Resolve Customer Request. This makes the system easy to demonstrate during project reviews, viva sessions, and final-year submissions.


---

# Problem Statement

Organizations in the affiliate domain often manage Affiliate Customers, Affiliate Leads, Affiliate Deals, Affiliate Interactions, and Affiliate Campaigns using paper registers, spreadsheets, or disconnected tools. These methods become difficult to maintain as data volume increases.

## Existing Problems

- Data is scattered across multiple files or registers.
- Searching and updating Affiliate Customers takes unnecessary time.
- Reports are prepared manually and may contain mistakes.
- Tracking Capture Lead and recent activity is difficult.
- There is no consistent audit history for important changes.
- Students and administrators cannot easily demonstrate a complete digital workflow.

## Proposed Problem Solution

Affiliate Management System solves these issues by providing a centralized web application with login, dashboard statistics, CRUD modules, reports, seed data, and documented APIs. The system is designed so that users can manage Affiliate Customers, Affiliate Leads, Affiliate Deals, Affiliate Interactions, and Affiliate Campaigns in a structured and reliable way.


---

# Objectives

The main objective of Affiliate Management System is to build a complete and easy-to-understand management system for the affiliate domain.

## Primary Objectives

- Provide secure admin login and protected dashboard access.
- Manage Affiliate Customers, Affiliate Leads, Affiliate Deals, Affiliate Interactions, and Affiliate Campaigns using CRUD operations.
- Store all project data in PostgreSQL.
- Provide dashboard statistics such as Total Customers, Open Leads, Pipeline Value, and Pending Follow Ups.
- Generate reports for monitoring and decision-making.
- Maintain audit logs for important user actions.
- Provide Swagger API documentation for backend testing.
- Include seed data for quick demonstration.

## Learning Objectives

- Understand full-stack project structure.
- Learn REST API design using .NET C#.
- Practice database modeling and relationships.
- Build reusable frontend components.
- Use Docker Compose for local deployment.
- Prepare documentation required for college submission.


---

# Major Project Profile

## Project Category

Final Year Major Project

## Complexity

advanced

## Problem Depth

Affiliate Management System is positioned as a final-year major project.

## Advanced Modules

- Advanced module enrichment not available.

## Major Workflows

- Workflow enrichment not available.

## Analytics Reports

- Analytics enrichment not available.

## Config-Driven Generation Scope

Generation mode: deterministic-config

- Domain configuration was used for modules, workflows, seed data, and documentation.

## Acceptance Tests

- Standard validation checks apply.


---

# System Requirements

## Functional Requirements

- The system shall allow admin login using demo credentials.
- The system shall display dashboard statistics for Affiliate Management System.
- The system shall allow users to create, view, update, and delete Affiliate Customers, Affiliate Leads, Affiliate Deals, Affiliate Interactions, and Affiliate Campaigns.
- The system shall support searching and filtering Affiliate Customers.
- The system shall provide reports for key project data.
- The system shall maintain audit logs for important actions.
- The system shall expose REST APIs with Swagger documentation.

## Non-Functional Requirements

- The system should be easy to run locally.
- The UI should be simple and student-friendly.
- API responses should be structured and consistent.
- The database should support project data and domain-specific seed data.
- The project should be portable through Docker Compose.
- Documentation should be clear enough for viva and submission.

## Users

- Admin
- Staff or operator
- Viewer or report user


---

# Software Requirements

## Development Software

- Node.js 20 or later
- pnpm package manager
- Docker Desktop or Docker Engine
- PostgreSQL, provided through Docker Compose or local configuration
- VS Code, Cursor, or another code editor
- Git

## Application Software

- Frontend: React + Tailwind
- Backend framework: .NET C#
- Database: PostgreSQL
- API documentation: Swagger
- Authentication: JWT-based auth structure

## Browser Requirement

Any modern browser such as Chrome, Edge, Firefox, or Safari can be used to access the frontend and Swagger documentation.


---

# Hardware Requirements

## Minimum Requirements

- Processor: Dual-core processor
- RAM: 4 GB
- Storage: 2 GB free space
- Network: Localhost access for frontend, backend, and database services

## Recommended Requirements

- Processor: Quad-core processor
- RAM: 8 GB or more
- Storage: 5 GB free space
- Docker-compatible development machine

## Deployment Environment

For college demonstration, the project can run on a laptop using Docker Compose. A separate production server is not required for basic project submission.


---

# Module Description

Affiliate Management System is divided into modules so each part of the system has a clear responsibility.

## Core Modules

- Dashboard: Shows Affiliate Customers, Affiliate Leads, Affiliate Deals, Affiliate Interactions, and Affiliate Campaigns statistics, insight panels, and domain workflow status.
- Affiliate Customers: Manages affiliate customers with affiliate customer code, affiliate customer name, affiliate category, business / crm management owner, affiliate customer status, affiliate customer code, affiliate company name, affiliate industry.
- Affiliate Leads: Manages affiliate leads with affiliate lead code, affiliate lead name, affiliate category, business / crm management owner, affiliate lead status, affiliate lead code, affiliate lead source, affiliate lead score.
- Affiliate Deals: Manages affiliate deals with affiliate deal code, affiliate deal name, affiliate category, business / crm management owner, affiliate deal status, affiliate deal number, affiliate deal value, affiliate deal stage.
- Affiliate Interactions: Manages affiliate interactions with affiliate interaction code, affiliate interaction name, affiliate category, business / crm management owner, affiliate interaction status, affiliate interaction number, affiliate channel, affiliate follow-up date.
- Affiliate Campaigns: Manages affiliate campaigns with affiliate campaign code, affiliate campaign name, affiliate category, business / crm management owner, affiliate campaign status, affiliate campaign code, affiliate budget, affiliate conversion rate.
- Capture Lead: Supports workflow steps such as Add Lead Source, Assign Owner, Qualify Need, Set Follow-up.
- Convert Deal: Supports workflow steps such as Review Lead, Prepare Proposal, Update Stage, Mark Conversion.
- Resolve Customer Request: Supports workflow steps such as Open Interaction, Add Response, Escalate If Needed, Close Request.
- Reports: Provides summary views for Affiliate Customers, Affiliate Leads, Affiliate Deals, Affiliate Interactions, and Affiliate Campaigns and configured workflows.
- Audit Trail: Tracks important actions performed in the system.

## Domain Entities

- Affiliate Customers: Affiliate Customer Code, Affiliate Customer Name, Affiliate Category, Business / CRM Management Owner, Affiliate Customer Status, Affiliate Customer Code, Affiliate Company Name, Affiliate Industry
- Affiliate Leads: Affiliate Lead Code, Affiliate Lead Name, Affiliate Category, Business / CRM Management Owner, Affiliate Lead Status, Affiliate Lead Code, Affiliate Lead Source, Affiliate Lead Score
- Affiliate Deals: Affiliate Deal Code, Affiliate Deal Name, Affiliate Category, Business / CRM Management Owner, Affiliate Deal Status, Affiliate Deal Number, Affiliate Deal Value, Affiliate Deal Stage
- Affiliate Interactions: Affiliate Interaction Code, Affiliate Interaction Name, Affiliate Category, Business / CRM Management Owner, Affiliate Interaction Status, Affiliate Interaction Number, Affiliate Channel, Affiliate Follow-up Date
- Affiliate Campaigns: Affiliate Campaign Code, Affiliate Campaign Name, Affiliate Category, Business / CRM Management Owner, Affiliate Campaign Status, Affiliate Campaign Code, Affiliate Budget, Affiliate Conversion Rate

## Domain Workflows

- Capture Lead: Add Lead Source -> Assign Owner -> Qualify Need -> Set Follow-up
- Convert Deal: Review Lead -> Prepare Proposal -> Update Stage -> Mark Conversion
- Resolve Customer Request: Open Interaction -> Add Response -> Escalate If Needed -> Close Request

## Dashboard Statistics

- Total Customers
- Open Leads
- Pipeline Value
- Pending Follow Ups

## Unique Domain Features

- Capture Lead: Capture Lead for affiliate management with clear steps, ownership, and audit-ready status updates.
- Convert Deal: Convert Deal for affiliate management with clear steps, ownership, and audit-ready status updates.
- Resolve Customer Request: Resolve Customer Request for affiliate management with clear steps, ownership, and audit-ready status updates.

## Seed Data Theme

- Primary Data: domain records with code, title, description, and status
- People / Owners: staff users and administrators
- Workflows: Capture Lead, Convert Deal, Resolve Customer Request


---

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


---

# UML Diagrams

## Use Case Diagram

```mermaid
flowchart LR
  Admin((Admin))
  Staff((Staff))
  Viewer((Viewer))

  Login[Login]
  Dashboard[View Dashboard]
  ManagePrimary[Manage Affiliate Customers]
  ManageWorkflow[Run Capture Lead]
  Reports[View Reports]
  Audit[View Audit Log]

  Admin --> Login
  Staff --> Login
  Viewer --> Login
  Admin --> Dashboard
  Staff --> Dashboard
  Viewer --> Dashboard
  Admin --> ManagePrimary
  Staff --> ManagePrimary
  Admin --> ManageWorkflow
  Staff --> ManageWorkflow
  Admin --> Reports
  Viewer --> Reports
  Admin --> Audit
```

## Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class DomainItem {
    +id
    +entityName
    +payload
    +status
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }

  User "1" --> "*" DomainItem
  DomainItem "1" --> "*" AuditLog
  User "1" --> "*" AuditLog
```

## Sequence Diagram

```mermaid
sequenceDiagram
  actor Admin
  participant UI as Frontend
  participant API as Backend API
  participant DB as PostgreSQL

  Admin->>UI: Submit login
  UI->>API: POST /api/auth/login
  API->>DB: Verify user
  DB-->>API: User found
  API-->>UI: JWT token
  Admin->>UI: Create Affiliate Customers
  UI->>API: POST /api/domain/AffiliateCustomer
  API->>DB: Save AffiliateCustomer
  API-->>UI: Created response
```


---

# API Documentation

The backend exposes REST APIs for Affiliate Management System. Swagger documentation is available at:

```txt
http://localhost:18080/api/docs
```

## Authentication

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login` | Login and receive an access token |

## Common APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check backend health |
| GET | `/api/dashboard/stats` | Fetch dashboard statistics |
| GET | `/api/reports/summary` | View report summary |
| GET | `/api/audit-log` | View audit history |

## Domain APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/domain/AffiliateCustomer` | List Affiliate Customers |
| POST | `/api/domain/AffiliateCustomer` | Create Affiliate Customers entry |
| GET | `/api/domain/AffiliateLead` | List Affiliate Leads |
| POST | `/api/domain/AffiliateLead` | Create Affiliate Leads entry |
| GET | `/api/domain/AffiliateDeal` | List Affiliate Deals |
| POST | `/api/domain/AffiliateDeal` | Create Affiliate Deals entry |
| GET | `/api/domain/AffiliateInteraction` | List Affiliate Interactions |
| POST | `/api/domain/AffiliateInteraction` | Create Affiliate Interactions entry |
| GET | `/api/domain/AffiliateCampaign` | List Affiliate Campaigns |
| POST | `/api/domain/AffiliateCampaign` | Create Affiliate Campaigns entry |

## Demo Login

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```


---

# Test Cases

| Test Case ID | Scenario | Steps | Expected Result |
| --- | --- | --- | --- |
| TC-001 | Admin login | Enter valid demo credentials and submit | Dashboard opens successfully |
| TC-002 | Invalid login | Enter wrong password and submit | Error message is displayed |
| TC-003 | View dashboard | Login and open dashboard | Statistics for Total Customers, Open Leads, Pipeline Value, and Pending Follow Ups are shown |
| TC-004 | Create AffiliateCustomer | Open Affiliate Customers page and submit valid form | New AffiliateCustomer entry is created |
| TC-005 | Edit record | Update an existing Affiliate Customers item | Updated values are saved |
| TC-006 | Delete record | Delete an existing item after confirmation | Item is removed or marked inactive |
| TC-007 | Search Affiliate Customers | Search by domain fields | Matching Affiliate Customers are displayed |
| TC-008 | View reports | Open reports page | Summary report loads correctly |
| TC-009 | Swagger check | Open `/api/docs` | Swagger documentation is visible |
| TC-010 | Health check | Call `/api/health` | API returns healthy status |

## Domain-Specific Test Focus

The tester should verify that seed data correctly represents domain records with code, title, description, and status, staff users and administrators, and Capture Lead, Convert Deal, Resolve Customer Request.


---

# Future Scope

Affiliate Management System can be extended with more advanced features after the base project is complete.

## Possible Enhancements

- Add role-based permissions for each module.
- Add advanced analytics and charts.
- Add PDF and Excel export for reports.
- Add email or SMS notifications.
- Add file upload support for documents and receipts.
- Add multi-branch or multi-location support.
- Add mobile-friendly progressive web app behavior.
- Add automated backups for PostgreSQL.
- Add approval workflows for important Capture Lead actions.

## Domain-Specific Enhancements

- Capture Lead: Capture Lead for affiliate management with clear steps, ownership, and audit-ready status updates.
- Convert Deal: Convert Deal for affiliate management with clear steps, ownership, and audit-ready status updates.
- Resolve Customer Request: Resolve Customer Request for affiliate management with clear steps, ownership, and audit-ready status updates.


---

# Conclusion

Affiliate Management System provides a complete full-stack management project for the affiliate domain. It solves common problems related to manual record keeping, slow searching, weak reporting, and lack of centralized data.

The system includes secure login, dashboard statistics, CRUD modules, reports, audit logs, seed data, API documentation, and Docker-based setup. The project also helps students understand frontend development, backend APIs, database design, authentication, deployment, and project documentation.

Overall, Affiliate Management System is suitable for college demonstrations, viva preparation, and final-year project submission because it combines practical domain features with a clear and explainable technical architecture.

