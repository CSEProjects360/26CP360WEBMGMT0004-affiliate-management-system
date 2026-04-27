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
