export const projectConfig: any = {
  "projectName": "affiliate-management-system",
  "displayName": "Affiliate Management",
  "shortDescription": "Affiliate Management for business / crm management workflows, dashboard tracking, domain records, reports, and audit history.",
  "longDescription": "A student-ready affiliate management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation.",
  "targetUsers": [
    "Sales Admin",
    "Sales Executive",
    "Support Agent",
    "Manager"
  ],
  "useCases": [
    "Manage affiliate customers for Affiliate Management",
    "Track affiliate leads and operational ownership",
    "Run capture lead workflow",
    "Generate affiliate reports and audit history"
  ],
  "projectCategory": "web",
  "projectCategoryName": "Web Application",
  "category": "Management",
  "layoutVariant": "sidebar-ops",
  "visualIdentity": {
    "icon": "Handshake",
    "heroTitle": "Affiliate Management Workspace",
    "heroSubtitle": "Affiliate Management workspace for affiliate customers, affiliate leads, affiliate deals, affiliate interactions, guided workflows, reports, and audit history.",
    "vectorTitle": "Affiliate Management vector dashboard",
    "vectorMotifs": [
      "Affiliate Customers",
      "Affiliate Leads",
      "Affiliate Deals",
      "Affiliate Interactions",
      "Affiliate Campaigns"
    ],
    "badge": "CRM Major Project",
    "vectorStyle": "crm-vector"
  },
  "sidebarGroups": [
    {
      "group": "Customer Operations",
      "items": [
        {
          "label": "Dashboard",
          "icon": "LineChart",
          "route": "/dashboard",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 1
        },
        {
          "label": "Affiliate Customers",
          "icon": "Users",
          "route": "/affiliate-customers",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 2
        },
        {
          "label": "Affiliate Leads",
          "icon": "Target",
          "route": "/affiliate-leads",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 3
        },
        {
          "label": "Affiliate Deals",
          "icon": "BadgeDollarSign",
          "route": "/affiliate-deals",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 4
        },
        {
          "label": "Affiliate Interactions",
          "icon": "MessagesSquare",
          "route": "/affiliate-interactions",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 5
        },
        {
          "label": "Affiliate Campaigns",
          "icon": "Megaphone",
          "route": "/affiliate-campaigns",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 6
        },
        {
          "label": "Capture Lead",
          "icon": "MessagesSquare",
          "route": "/affiliate-workflows/capture-lead",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 7
        },
        {
          "label": "Convert Deal",
          "icon": "MessagesSquare",
          "route": "/affiliate-workflows/convert-deal",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 8
        },
        {
          "label": "Resolve Customer Request",
          "icon": "MessagesSquare",
          "route": "/affiliate-workflows/resolve-customer-request",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 9
        },
        {
          "label": "Reports",
          "icon": "ChartSpline",
          "route": "/reports",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 10
        },
        {
          "label": "Audit Trail",
          "icon": "History",
          "route": "/audit-logs",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 11
        }
      ]
    }
  ],
  "entities": [
    {
      "name": "AffiliateCustomer",
      "plural": "Affiliate Customers",
      "route": "/affiliate-customers",
      "icon": "Users",
      "fields": [
        {
          "name": "customerCode",
          "label": "Affiliate Customer Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Affiliate Customer Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Affiliate Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Business / CRM Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Affiliate Customer Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "customerCode",
          "label": "Affiliate Customer Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "companyName",
          "label": "Affiliate Company Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "industry",
          "label": "Affiliate Industry",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Affiliate Customers",
        "createAction": "Add Affiliate Customer",
        "intro": "Affiliate Management uses affiliate customers to handle affiliate operations with domain-specific tracking.",
        "searchPlaceholder": "Search affiliate customers by code, name, category, owner, or status...",
        "emptyState": "No affiliate customers have been added yet.",
        "successMessage": "Affiliate Customer saved successfully.",
        "validationMessage": "Please enter valid affiliate customers details."
      },
      "seed": [
        {
          "customerCode": "AC-2026-0001",
          "name": "Aarav Sharma",
          "category": "Affiliate Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "companyName": "Aarav Sharma",
          "industry": "Northstar Operations Affiliate Customer 1",
          "title": "Affiliate Support Ticket"
        },
        {
          "customerCode": "AC-2026-0002",
          "name": "Diya Patel",
          "category": "Affiliate Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "companyName": "Diya Patel",
          "industry": "Greenfield Services Affiliate Customer 2",
          "title": "Affiliate Renewal Opportunity"
        },
        {
          "customerCode": "AC-2026-0003",
          "name": "Rohan Mehta",
          "category": "Affiliate Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "companyName": "Rohan Mehta",
          "industry": "BluePeak Solutions Affiliate Customer 3",
          "title": "Affiliate Campaign Response"
        },
        {
          "customerCode": "AC-2026-0004",
          "name": "Ananya Rao",
          "category": "Affiliate Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "companyName": "Ananya Rao",
          "industry": "MetroCare Group Affiliate Customer 4",
          "title": "Affiliate Enterprise Lead"
        },
        {
          "customerCode": "AC-2026-0005",
          "name": "Kabir Singh",
          "category": "Affiliate Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "companyName": "Kabir Singh",
          "industry": "Sunrise Associates Affiliate Customer 5",
          "title": "Affiliate Support Ticket"
        },
        {
          "customerCode": "AC-2026-0006",
          "name": "Isha Nair",
          "category": "Affiliate Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "companyName": "Isha Nair",
          "industry": "Vertex Admin Office Affiliate Customer 6",
          "title": "Affiliate Renewal Opportunity"
        },
        {
          "customerCode": "AC-2026-0007",
          "name": "Arjun Verma",
          "category": "Affiliate Review",
          "ownerName": "Arjun Verma",
          "status": "Active",
          "companyName": "Arjun Verma",
          "industry": "PrimeWorks Hub Affiliate Customer 7",
          "title": "Affiliate Campaign Response"
        },
        {
          "customerCode": "AC-2026-0008",
          "name": "Meera Iyer",
          "category": "Affiliate Support",
          "ownerName": "Meera Iyer",
          "status": "Pending Review",
          "companyName": "Meera Iyer",
          "industry": "SilverLine Center Affiliate Customer 8",
          "title": "Affiliate Enterprise Lead"
        },
        {
          "customerCode": "AC-2026-0009",
          "name": "Vivaan Joshi",
          "category": "Affiliate Operations",
          "ownerName": "Vivaan Joshi",
          "status": "Approved",
          "companyName": "Vivaan Joshi",
          "industry": "NovaLink Services Affiliate Customer 9",
          "title": "Affiliate Support Ticket"
        },
        {
          "customerCode": "AC-2026-0010",
          "name": "Sara Khan",
          "category": "Affiliate Service",
          "ownerName": "Sara Khan",
          "status": "In Progress",
          "companyName": "Sara Khan",
          "industry": "CedarPoint Unit Affiliate Customer 10",
          "title": "Affiliate Renewal Opportunity"
        }
      ]
    },
    {
      "name": "AffiliateLead",
      "plural": "Affiliate Leads",
      "route": "/affiliate-leads",
      "icon": "Target",
      "fields": [
        {
          "name": "leadCode",
          "label": "Affiliate Lead Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Affiliate Lead Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Affiliate Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Business / CRM Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Affiliate Lead Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "leadCode",
          "label": "Affiliate Lead Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "leadSource",
          "label": "Affiliate Lead Source",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "leadScore",
          "label": "Affiliate Lead Score",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Affiliate Leads",
        "createAction": "Manage Affiliate Lead",
        "intro": "Affiliate Management uses affiliate leads to handle affiliate operations with domain-specific tracking.",
        "searchPlaceholder": "Search affiliate leads by code, name, category, owner, or status...",
        "emptyState": "No affiliate leads have been added yet.",
        "successMessage": "Affiliate Lead saved successfully.",
        "validationMessage": "Please enter valid affiliate leads details."
      },
      "seed": [
        {
          "leadCode": "AL-2026-0001",
          "name": "Aarav Sharma",
          "category": "Affiliate Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "leadSource": "Pending",
          "leadScore": 14,
          "title": "Affiliate Support Ticket"
        },
        {
          "leadCode": "AL-2026-0002",
          "name": "Diya Patel",
          "category": "Affiliate Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "leadSource": "Approved",
          "leadScore": 21,
          "title": "Affiliate Renewal Opportunity"
        },
        {
          "leadCode": "AL-2026-0003",
          "name": "Rohan Mehta",
          "category": "Affiliate Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "leadSource": "Closed",
          "leadScore": 28,
          "title": "Affiliate Campaign Response"
        },
        {
          "leadCode": "AL-2026-0004",
          "name": "Ananya Rao",
          "category": "Affiliate Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "leadSource": "Active",
          "leadScore": 35,
          "title": "Affiliate Enterprise Lead"
        },
        {
          "leadCode": "AL-2026-0005",
          "name": "Kabir Singh",
          "category": "Affiliate Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "leadSource": "Pending",
          "leadScore": 42,
          "title": "Affiliate Support Ticket"
        },
        {
          "leadCode": "AL-2026-0006",
          "name": "Isha Nair",
          "category": "Affiliate Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "leadSource": "Approved",
          "leadScore": 49,
          "title": "Affiliate Renewal Opportunity"
        }
      ]
    },
    {
      "name": "AffiliateDeal",
      "plural": "Affiliate Deals",
      "route": "/affiliate-deals",
      "icon": "BadgeDollarSign",
      "fields": [
        {
          "name": "dealCode",
          "label": "Affiliate Deal Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Affiliate Deal Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Affiliate Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Business / CRM Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Affiliate Deal Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "dealNo",
          "label": "Affiliate Deal Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "dealValue",
          "label": "Affiliate Deal Value",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "stage",
          "label": "Affiliate Deal Stage",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Affiliate Deals",
        "createAction": "Manage Affiliate Deal",
        "intro": "Affiliate Management uses affiliate deals to handle affiliate operations with domain-specific tracking.",
        "searchPlaceholder": "Search affiliate deals by code, name, category, owner, or status...",
        "emptyState": "No affiliate deals have been added yet.",
        "successMessage": "Affiliate Deal saved successfully.",
        "validationMessage": "Please enter valid affiliate deals details."
      },
      "seed": [
        {
          "dealCode": "AD-2026-0001",
          "name": "Aarav Sharma",
          "category": "Affiliate Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "dealNo": "AD-2026-0001",
          "dealValue": 1250,
          "stage": "Active",
          "title": "Affiliate Support Ticket"
        },
        {
          "dealCode": "AD-2026-0002",
          "name": "Diya Patel",
          "category": "Affiliate Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "dealNo": "AD-2026-0002",
          "dealValue": 2500,
          "stage": "Pending Review",
          "title": "Affiliate Renewal Opportunity"
        },
        {
          "dealCode": "AD-2026-0003",
          "name": "Rohan Mehta",
          "category": "Affiliate Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "dealNo": "AD-2026-0003",
          "dealValue": 3750,
          "stage": "Approved",
          "title": "Affiliate Campaign Response"
        },
        {
          "dealCode": "AD-2026-0004",
          "name": "Ananya Rao",
          "category": "Affiliate Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "dealNo": "AD-2026-0004",
          "dealValue": 5000,
          "stage": "In Progress",
          "title": "Affiliate Enterprise Lead"
        },
        {
          "dealCode": "AD-2026-0005",
          "name": "Kabir Singh",
          "category": "Affiliate Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "dealNo": "AD-2026-0005",
          "dealValue": 6250,
          "stage": "Closed",
          "title": "Affiliate Support Ticket"
        },
        {
          "dealCode": "AD-2026-0006",
          "name": "Isha Nair",
          "category": "Affiliate Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "dealNo": "AD-2026-0006",
          "dealValue": 7500,
          "stage": "Escalated",
          "title": "Affiliate Renewal Opportunity"
        }
      ]
    },
    {
      "name": "AffiliateInteraction",
      "plural": "Affiliate Interactions",
      "route": "/affiliate-interactions",
      "icon": "MessagesSquare",
      "fields": [
        {
          "name": "interactionCode",
          "label": "Affiliate Interaction Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Affiliate Interaction Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Affiliate Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Business / CRM Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Affiliate Interaction Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "interactionNo",
          "label": "Affiliate Interaction Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "channel",
          "label": "Affiliate Channel",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "followUpDate",
          "label": "Affiliate Follow-up Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Affiliate Interactions",
        "createAction": "Manage Affiliate Interaction",
        "intro": "Affiliate Management uses affiliate interactions to handle affiliate operations with domain-specific tracking.",
        "searchPlaceholder": "Search affiliate interactions by code, name, category, owner, or status...",
        "emptyState": "No affiliate interactions have been added yet.",
        "successMessage": "Affiliate Interaction saved successfully.",
        "validationMessage": "Please enter valid affiliate interactions details."
      },
      "seed": [
        {
          "interactionCode": "AI-2026-0001",
          "name": "Aarav Sharma",
          "category": "Affiliate Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "interactionNo": "AI-2026-0001",
          "channel": "Northstar Operations Affiliate Interaction 1",
          "followUpDate": "2026-05-01",
          "title": "Affiliate Support Ticket"
        },
        {
          "interactionCode": "AI-2026-0002",
          "name": "Diya Patel",
          "category": "Affiliate Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "interactionNo": "AI-2026-0002",
          "channel": "Greenfield Services Affiliate Interaction 2",
          "followUpDate": "2026-05-02",
          "title": "Affiliate Renewal Opportunity"
        },
        {
          "interactionCode": "AI-2026-0003",
          "name": "Rohan Mehta",
          "category": "Affiliate Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "interactionNo": "AI-2026-0003",
          "channel": "BluePeak Solutions Affiliate Interaction 3",
          "followUpDate": "2026-05-03",
          "title": "Affiliate Campaign Response"
        },
        {
          "interactionCode": "AI-2026-0004",
          "name": "Ananya Rao",
          "category": "Affiliate Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "interactionNo": "AI-2026-0004",
          "channel": "MetroCare Group Affiliate Interaction 4",
          "followUpDate": "2026-05-04",
          "title": "Affiliate Enterprise Lead"
        },
        {
          "interactionCode": "AI-2026-0005",
          "name": "Kabir Singh",
          "category": "Affiliate Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "interactionNo": "AI-2026-0005",
          "channel": "Sunrise Associates Affiliate Interaction 5",
          "followUpDate": "2026-05-05",
          "title": "Affiliate Support Ticket"
        },
        {
          "interactionCode": "AI-2026-0006",
          "name": "Isha Nair",
          "category": "Affiliate Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "interactionNo": "AI-2026-0006",
          "channel": "Vertex Admin Office Affiliate Interaction 6",
          "followUpDate": "2026-05-06",
          "title": "Affiliate Renewal Opportunity"
        }
      ]
    },
    {
      "name": "AffiliateCampaign",
      "plural": "Affiliate Campaigns",
      "route": "/affiliate-campaigns",
      "icon": "Megaphone",
      "fields": [
        {
          "name": "campaignCode",
          "label": "Affiliate Campaign Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Affiliate Campaign Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Affiliate Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Business / CRM Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Affiliate Campaign Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "campaignCode",
          "label": "Affiliate Campaign Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "budget",
          "label": "Affiliate Budget",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "conversionRate",
          "label": "Affiliate Conversion Rate",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Affiliate Campaigns",
        "createAction": "Manage Affiliate Campaign",
        "intro": "Affiliate Management uses affiliate campaigns to handle affiliate operations with domain-specific tracking.",
        "searchPlaceholder": "Search affiliate campaigns by code, name, category, owner, or status...",
        "emptyState": "No affiliate campaigns have been added yet.",
        "successMessage": "Affiliate Campaign saved successfully.",
        "validationMessage": "Please enter valid affiliate campaigns details."
      },
      "seed": [
        {
          "campaignCode": "AC-2026-0001",
          "name": "Aarav Sharma",
          "category": "Affiliate Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "budget": 1250,
          "conversionRate": "Northstar Operations Affiliate Campaign 1",
          "title": "Affiliate Support Ticket"
        },
        {
          "campaignCode": "AC-2026-0002",
          "name": "Diya Patel",
          "category": "Affiliate Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "budget": 2500,
          "conversionRate": "Greenfield Services Affiliate Campaign 2",
          "title": "Affiliate Renewal Opportunity"
        },
        {
          "campaignCode": "AC-2026-0003",
          "name": "Rohan Mehta",
          "category": "Affiliate Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "budget": 3750,
          "conversionRate": "BluePeak Solutions Affiliate Campaign 3",
          "title": "Affiliate Campaign Response"
        },
        {
          "campaignCode": "AC-2026-0004",
          "name": "Ananya Rao",
          "category": "Affiliate Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "budget": 5000,
          "conversionRate": "MetroCare Group Affiliate Campaign 4",
          "title": "Affiliate Enterprise Lead"
        },
        {
          "campaignCode": "AC-2026-0005",
          "name": "Kabir Singh",
          "category": "Affiliate Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "budget": 6250,
          "conversionRate": "Sunrise Associates Affiliate Campaign 5",
          "title": "Affiliate Support Ticket"
        },
        {
          "campaignCode": "AC-2026-0006",
          "name": "Isha Nair",
          "category": "Affiliate Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "budget": 7500,
          "conversionRate": "Vertex Admin Office Affiliate Campaign 6",
          "title": "Affiliate Renewal Opportunity"
        }
      ]
    }
  ],
  "workflows": [
    {
      "name": "CaptureLead",
      "label": "Capture Lead",
      "description": "Capture Lead for affiliate management with clear steps, ownership, and audit-ready status updates.",
      "route": "/affiliate-workflows/capture-lead",
      "steps": [
        "Add Lead Source",
        "Assign Owner",
        "Qualify Need",
        "Set Follow-up"
      ],
      "actions": [
        "Add Lead Source",
        "Assign Owner",
        "Qualify Need",
        "Set Follow-up"
      ],
      "serviceMethod": "captureLead",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "ConvertDeal",
      "label": "Convert Deal",
      "description": "Convert Deal for affiliate management with clear steps, ownership, and audit-ready status updates.",
      "route": "/affiliate-workflows/convert-deal",
      "steps": [
        "Review Lead",
        "Prepare Proposal",
        "Update Stage",
        "Mark Conversion"
      ],
      "actions": [
        "Review Lead",
        "Prepare Proposal",
        "Update Stage",
        "Mark Conversion"
      ],
      "serviceMethod": "convertDeal",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "ResolveCustomerRequest",
      "label": "Resolve Customer Request",
      "description": "Resolve Customer Request for affiliate management with clear steps, ownership, and audit-ready status updates.",
      "route": "/affiliate-workflows/resolve-customer-request",
      "steps": [
        "Open Interaction",
        "Add Response",
        "Escalate If Needed",
        "Close Request"
      ],
      "actions": [
        "Open Interaction",
        "Add Response",
        "Escalate If Needed",
        "Close Request"
      ],
      "serviceMethod": "resolveCustomerRequest",
      "pluginHook": "generateWorkflowActions"
    }
  ],
  "pluginHooks": [
    "beforeCreateEntity",
    "afterCreateEntity",
    "calculateDerivedFields",
    "generateWorkflowActions",
    "seedDomainData"
  ],
  "theme": {
    "accent": "crm-affiliate",
    "sidebarTitle": "Affiliate Management for business / crm management workflows, dashboard tracking, domain records, reports, and audit history."
  },
  "themeConfig": {
    "projectName": "affiliate-management",
    "displayName": "Affiliate Management",
    "domain": "crm",
    "designTemplateId": "crm-sidebar-ops",
    "designTemplateName": "Affiliate Management Sidebar Ops",
    "style": "crm-major-project",
    "styleDescription": "Affiliate Management layout with crm-vector visuals and domain-specific controls.",
    "colors": {
      "primary": "#7c3aed",
      "accent": "#06b6d4",
      "background": "#faf5ff",
      "surface": "#ffffff",
      "muted": "#ede9fe",
      "text": "#111827"
    },
    "radius": "10px",
    "density": "comfortable",
    "vector": "crm-vector",
    "vectorFamily": "crm-affiliate",
    "illustration": {
      "title": "Affiliate Management visual",
      "motifs": [
        "Affiliate Customers",
        "Affiliate Leads",
        "Affiliate Deals",
        "Affiliate Interactions"
      ]
    },
    "sidebarVariant": "sidebar-ops",
    "cardStyle": "insight-panel",
    "layout": {
      "variant": "sidebar-ops"
    }
  },
  "dashboardTitle": "Affiliate Management Command Center",
  "dashboardIntro": "Affiliate Management shows affiliate customers, affiliate leads, affiliate deals, affiliate interactions, workflows, alerts, and reports.",
  "workflowPanelTitle": "Affiliate Management Workflow Board",
  "tableSearchPlaceholder": "Search affiliate customers, affiliate leads, affiliate deals...",
  "emptyState": "No affiliate customers found for this filter.",
  "navigationLabels": [
    {
      "to": "/dashboard",
      "label": "Dashboard",
      "icon": "LineChart",
      "group": "Customer Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/affiliate-customers",
      "label": "Affiliate Customers",
      "icon": "Users",
      "group": "Customer Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/affiliate-leads",
      "label": "Affiliate Leads",
      "icon": "Target",
      "group": "Customer Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/affiliate-deals",
      "label": "Affiliate Deals",
      "icon": "BadgeDollarSign",
      "group": "Customer Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/affiliate-interactions",
      "label": "Affiliate Interactions",
      "icon": "MessagesSquare",
      "group": "Customer Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/affiliate-campaigns",
      "label": "Affiliate Campaigns",
      "icon": "Megaphone",
      "group": "Customer Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/affiliate-workflows/capture-lead",
      "label": "Capture Lead",
      "icon": "MessagesSquare",
      "group": "Customer Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/affiliate-workflows/convert-deal",
      "label": "Convert Deal",
      "icon": "MessagesSquare",
      "group": "Customer Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/affiliate-workflows/resolve-customer-request",
      "label": "Resolve Customer Request",
      "icon": "MessagesSquare",
      "group": "Customer Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/reports",
      "label": "Reports",
      "icon": "ChartSpline",
      "group": "Customer Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/audit-logs",
      "label": "Audit Trail",
      "icon": "History",
      "group": "Customer Operations",
      "roles": [
        "admin",
        "operator"
      ]
    }
  ],
  "dashboardCards": [
    {
      "key": "domain:AffiliateCustomer",
      "title": "Total Customers",
      "helper": "count metric from AffiliateCustomer",
      "sourceEntity": "AffiliateCustomer",
      "metric": "count",
      "value": "40"
    },
    {
      "key": "domain:AffiliateLead",
      "title": "Open Leads",
      "helper": "pendingCount metric from AffiliateLead",
      "sourceEntity": "AffiliateLead",
      "metric": "pendingCount",
      "value": "27"
    },
    {
      "key": "domain:AffiliateDeal",
      "title": "Pipeline Value",
      "helper": "sumValue metric from AffiliateDeal",
      "sourceEntity": "AffiliateDeal",
      "metric": "sumValue",
      "value": "30"
    },
    {
      "key": "domain:AffiliateInteraction",
      "title": "Pending Follow-ups",
      "helper": "todayCount metric from AffiliateInteraction",
      "sourceEntity": "AffiliateInteraction",
      "metric": "todayCount",
      "value": "25"
    }
  ],
  "domainModules": [
    {
      "title": "Affiliate Customers",
      "description": "Affiliate Customers module with Affiliate Customer Code, Affiliate Customer Name, Affiliate Category, Business / CRM Management Owner.",
      "metric": "26",
      "tone": "blue"
    },
    {
      "title": "Affiliate Leads",
      "description": "Affiliate Leads module with Affiliate Lead Code, Affiliate Lead Name, Affiliate Category, Business / CRM Management Owner.",
      "metric": "16",
      "tone": "emerald"
    },
    {
      "title": "Affiliate Deals",
      "description": "Affiliate Deals module with Affiliate Deal Code, Affiliate Deal Name, Affiliate Category, Business / CRM Management Owner.",
      "metric": "16",
      "tone": "amber"
    },
    {
      "title": "Affiliate Interactions",
      "description": "Affiliate Interactions module with Affiliate Interaction Code, Affiliate Interaction Name, Affiliate Category, Business / CRM Management Owner.",
      "metric": "36",
      "tone": "rose"
    },
    {
      "title": "Affiliate Campaigns",
      "description": "Affiliate Campaigns module with Affiliate Campaign Code, Affiliate Campaign Name, Affiliate Category, Business / CRM Management Owner.",
      "metric": "12",
      "tone": "violet"
    }
  ],
  "workflowSteps": [
    "Add Lead Source",
    "Assign Owner",
    "Qualify Need",
    "Set Follow-up"
  ],
  "quickActions": [
    "Capture Lead",
    "Convert Deal",
    "Resolve Customer Request"
  ],
  "insightPanels": [
    {
      "title": "Capture Lead",
      "value": "16",
      "description": "Capture Lead for affiliate management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Convert Deal",
      "value": "10",
      "description": "Convert Deal for affiliate management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Resolve Customer Request",
      "value": "11",
      "description": "Resolve Customer Request for affiliate management with clear steps, ownership, and audit-ready status updates."
    }
  ],
  "formSchema": [
    {
      "name": "customerCode",
      "label": "Affiliate Customer Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true,
      "unique": true
    },
    {
      "name": "name",
      "label": "Affiliate Customer Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "category",
      "label": "Affiliate Category",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "ownerName",
      "label": "Business / CRM Management Owner",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "status",
      "label": "Affiliate Customer Status",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending Review",
        "Approved",
        "Closed"
      ]
    },
    {
      "name": "customerCode",
      "label": "Affiliate Customer Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "companyName",
      "label": "Affiliate Company Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "industry",
      "label": "Affiliate Industry",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    }
  ],
  "recordPage": {
    "entityName": "AffiliateCustomer",
    "title": "Affiliate Customers",
    "route": "/affiliate-customers",
    "createAction": "Add Affiliate Customer",
    "intro": "Affiliate Management uses affiliate customers to handle affiliate operations with domain-specific tracking.",
    "searchPlaceholder": "Search affiliate customers by code, name, category, owner, or status...",
    "emptyState": "No affiliate customers have been added yet.",
    "fields": [
      {
        "name": "customerCode",
        "label": "Affiliate Customer Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Affiliate Customer Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Affiliate Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Business / CRM Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Affiliate Customer Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "customerCode",
        "label": "Affiliate Customer Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "companyName",
        "label": "Affiliate Company Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "industry",
        "label": "Affiliate Industry",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "customerCode",
        "label": "Affiliate Customer Code"
      },
      {
        "key": "name",
        "label": "Affiliate Customer Name"
      },
      {
        "key": "category",
        "label": "Affiliate Category"
      },
      {
        "key": "ownerName",
        "label": "Business / CRM Management Owner"
      },
      {
        "key": "status",
        "label": "Affiliate Customer Status"
      },
      {
        "key": "customerCode",
        "label": "Affiliate Customer Code"
      },
      {
        "key": "companyName",
        "label": "Affiliate Company Name"
      },
      {
        "key": "industry",
        "label": "Affiliate Industry"
      }
    ]
  },
  "transactionPage": {
    "entityName": "AffiliateLead",
    "title": "Affiliate Leads",
    "route": "/affiliate-leads",
    "createAction": "Manage Affiliate Lead",
    "intro": "Affiliate Management uses affiliate leads to handle affiliate operations with domain-specific tracking.",
    "searchPlaceholder": "Search affiliate leads by code, name, category, owner, or status...",
    "emptyState": "No affiliate leads have been added yet.",
    "fields": [
      {
        "name": "leadCode",
        "label": "Affiliate Lead Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Affiliate Lead Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Affiliate Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Business / CRM Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Affiliate Lead Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "leadCode",
        "label": "Affiliate Lead Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "leadSource",
        "label": "Affiliate Lead Source",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "leadScore",
        "label": "Affiliate Lead Score",
        "type": "number",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "leadCode",
        "label": "Affiliate Lead Code"
      },
      {
        "key": "name",
        "label": "Affiliate Lead Name"
      },
      {
        "key": "category",
        "label": "Affiliate Category"
      },
      {
        "key": "ownerName",
        "label": "Business / CRM Management Owner"
      },
      {
        "key": "status",
        "label": "Affiliate Lead Status"
      },
      {
        "key": "leadCode",
        "label": "Affiliate Lead Code"
      },
      {
        "key": "leadSource",
        "label": "Affiliate Lead Source"
      },
      {
        "key": "leadScore",
        "label": "Affiliate Lead Score"
      }
    ]
  },
  "entityPages": {
    "AffiliateCustomer": {
      "entityName": "AffiliateCustomer",
      "title": "Affiliate Customers",
      "route": "/affiliate-customers",
      "createAction": "Add Affiliate Customer",
      "intro": "Affiliate Management uses affiliate customers to handle affiliate operations with domain-specific tracking.",
      "searchPlaceholder": "Search affiliate customers by code, name, category, owner, or status...",
      "emptyState": "No affiliate customers have been added yet.",
      "fields": [
        {
          "name": "customerCode",
          "label": "Affiliate Customer Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Affiliate Customer Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Affiliate Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Business / CRM Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Affiliate Customer Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "customerCode",
          "label": "Affiliate Customer Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "companyName",
          "label": "Affiliate Company Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "industry",
          "label": "Affiliate Industry",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "customerCode",
          "label": "Affiliate Customer Code"
        },
        {
          "key": "name",
          "label": "Affiliate Customer Name"
        },
        {
          "key": "category",
          "label": "Affiliate Category"
        },
        {
          "key": "ownerName",
          "label": "Business / CRM Management Owner"
        },
        {
          "key": "status",
          "label": "Affiliate Customer Status"
        },
        {
          "key": "customerCode",
          "label": "Affiliate Customer Code"
        },
        {
          "key": "companyName",
          "label": "Affiliate Company Name"
        },
        {
          "key": "industry",
          "label": "Affiliate Industry"
        }
      ]
    },
    "AffiliateLead": {
      "entityName": "AffiliateLead",
      "title": "Affiliate Leads",
      "route": "/affiliate-leads",
      "createAction": "Manage Affiliate Lead",
      "intro": "Affiliate Management uses affiliate leads to handle affiliate operations with domain-specific tracking.",
      "searchPlaceholder": "Search affiliate leads by code, name, category, owner, or status...",
      "emptyState": "No affiliate leads have been added yet.",
      "fields": [
        {
          "name": "leadCode",
          "label": "Affiliate Lead Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Affiliate Lead Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Affiliate Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Business / CRM Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Affiliate Lead Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "leadCode",
          "label": "Affiliate Lead Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "leadSource",
          "label": "Affiliate Lead Source",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "leadScore",
          "label": "Affiliate Lead Score",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "leadCode",
          "label": "Affiliate Lead Code"
        },
        {
          "key": "name",
          "label": "Affiliate Lead Name"
        },
        {
          "key": "category",
          "label": "Affiliate Category"
        },
        {
          "key": "ownerName",
          "label": "Business / CRM Management Owner"
        },
        {
          "key": "status",
          "label": "Affiliate Lead Status"
        },
        {
          "key": "leadCode",
          "label": "Affiliate Lead Code"
        },
        {
          "key": "leadSource",
          "label": "Affiliate Lead Source"
        },
        {
          "key": "leadScore",
          "label": "Affiliate Lead Score"
        }
      ]
    },
    "AffiliateDeal": {
      "entityName": "AffiliateDeal",
      "title": "Affiliate Deals",
      "route": "/affiliate-deals",
      "createAction": "Manage Affiliate Deal",
      "intro": "Affiliate Management uses affiliate deals to handle affiliate operations with domain-specific tracking.",
      "searchPlaceholder": "Search affiliate deals by code, name, category, owner, or status...",
      "emptyState": "No affiliate deals have been added yet.",
      "fields": [
        {
          "name": "dealCode",
          "label": "Affiliate Deal Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Affiliate Deal Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Affiliate Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Business / CRM Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Affiliate Deal Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "dealNo",
          "label": "Affiliate Deal Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "dealValue",
          "label": "Affiliate Deal Value",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "stage",
          "label": "Affiliate Deal Stage",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "dealCode",
          "label": "Affiliate Deal Code"
        },
        {
          "key": "name",
          "label": "Affiliate Deal Name"
        },
        {
          "key": "category",
          "label": "Affiliate Category"
        },
        {
          "key": "ownerName",
          "label": "Business / CRM Management Owner"
        },
        {
          "key": "status",
          "label": "Affiliate Deal Status"
        },
        {
          "key": "dealNo",
          "label": "Affiliate Deal Number"
        },
        {
          "key": "dealValue",
          "label": "Affiliate Deal Value"
        },
        {
          "key": "stage",
          "label": "Affiliate Deal Stage"
        }
      ]
    },
    "AffiliateInteraction": {
      "entityName": "AffiliateInteraction",
      "title": "Affiliate Interactions",
      "route": "/affiliate-interactions",
      "createAction": "Manage Affiliate Interaction",
      "intro": "Affiliate Management uses affiliate interactions to handle affiliate operations with domain-specific tracking.",
      "searchPlaceholder": "Search affiliate interactions by code, name, category, owner, or status...",
      "emptyState": "No affiliate interactions have been added yet.",
      "fields": [
        {
          "name": "interactionCode",
          "label": "Affiliate Interaction Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Affiliate Interaction Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Affiliate Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Business / CRM Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Affiliate Interaction Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "interactionNo",
          "label": "Affiliate Interaction Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "channel",
          "label": "Affiliate Channel",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "followUpDate",
          "label": "Affiliate Follow-up Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "interactionCode",
          "label": "Affiliate Interaction Code"
        },
        {
          "key": "name",
          "label": "Affiliate Interaction Name"
        },
        {
          "key": "category",
          "label": "Affiliate Category"
        },
        {
          "key": "ownerName",
          "label": "Business / CRM Management Owner"
        },
        {
          "key": "status",
          "label": "Affiliate Interaction Status"
        },
        {
          "key": "interactionNo",
          "label": "Affiliate Interaction Number"
        },
        {
          "key": "channel",
          "label": "Affiliate Channel"
        },
        {
          "key": "followUpDate",
          "label": "Affiliate Follow-up Date"
        }
      ]
    },
    "AffiliateCampaign": {
      "entityName": "AffiliateCampaign",
      "title": "Affiliate Campaigns",
      "route": "/affiliate-campaigns",
      "createAction": "Manage Affiliate Campaign",
      "intro": "Affiliate Management uses affiliate campaigns to handle affiliate operations with domain-specific tracking.",
      "searchPlaceholder": "Search affiliate campaigns by code, name, category, owner, or status...",
      "emptyState": "No affiliate campaigns have been added yet.",
      "fields": [
        {
          "name": "campaignCode",
          "label": "Affiliate Campaign Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Affiliate Campaign Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Affiliate Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Business / CRM Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Affiliate Campaign Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "campaignCode",
          "label": "Affiliate Campaign Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "budget",
          "label": "Affiliate Budget",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "conversionRate",
          "label": "Affiliate Conversion Rate",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "campaignCode",
          "label": "Affiliate Campaign Code"
        },
        {
          "key": "name",
          "label": "Affiliate Campaign Name"
        },
        {
          "key": "category",
          "label": "Affiliate Category"
        },
        {
          "key": "ownerName",
          "label": "Business / CRM Management Owner"
        },
        {
          "key": "status",
          "label": "Affiliate Campaign Status"
        },
        {
          "key": "campaignCode",
          "label": "Affiliate Campaign Code"
        },
        {
          "key": "budget",
          "label": "Affiliate Budget"
        },
        {
          "key": "conversionRate",
          "label": "Affiliate Conversion Rate"
        }
      ]
    }
  },
  "reportSections": [
    {
      "heading": "Project Overview",
      "description": "A student-ready affiliate management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation."
    },
    {
      "heading": "Demo Use Cases",
      "description": "Manage affiliate customers for Affiliate Management, Track affiliate leads and operational ownership, Run capture lead workflow, Generate affiliate reports and audit history"
    },
    {
      "heading": "Learning Outcomes",
      "description": "Affiliate Management domain modelling, Business / CRM Management CRUD and dashboard design, Affiliate workflow automation, Student-ready documentation, screenshots, and Docker deployment"
    }
  ],
  "docs": {
    "problemStatement": "Affiliate Management needs a focused system for affiliate customers, affiliate leads, affiliate deals, affiliate interactions, workflows, reports, and audit visibility instead of manual spreadsheets.",
    "learningOutcomes": [
      "Affiliate Management domain modelling",
      "Business / CRM Management CRUD and dashboard design",
      "Affiliate workflow automation",
      "Student-ready documentation, screenshots, and Docker deployment"
    ]
  }
};
