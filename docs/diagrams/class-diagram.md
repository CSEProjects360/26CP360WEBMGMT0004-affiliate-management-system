# Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class AffiliateCustomer {
    +customerCode
    +name
    +category
    +ownerName
    +status
    +customerCode
  }
  class AffiliateLead {
    +leadCode
    +name
    +category
    +ownerName
    +status
    +leadCode
  }
  class AffiliateDeal {
    +dealCode
    +name
    +category
    +ownerName
    +status
    +dealNo
  }
  class AffiliateInteraction {
    +interactionCode
    +name
    +category
    +ownerName
    +status
    +interactionNo
  }
  class AffiliateCampaign {
    +campaignCode
    +name
    +category
    +ownerName
    +status
    +campaignCode
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }
  AffiliateCustomer --> AffiliateLead
  AffiliateCustomer --> AffiliateDeal
  AffiliateCustomer --> AffiliateInteraction
  AffiliateCustomer --> AffiliateCampaign
  User --> AuditLog
```
