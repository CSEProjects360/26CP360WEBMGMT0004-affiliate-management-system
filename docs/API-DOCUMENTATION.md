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
