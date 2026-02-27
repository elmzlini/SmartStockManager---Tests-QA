TEST PLAN
Smart Stock Manager Web Application
1. Introduction

Ce document décrit la stratégie, la portée, les ressources et les activités de test pour l’application web de gestion de stock.

L’objectif principal est de garantir que l’application répond aux exigences fonctionnelles, est stable, sécurisée et prête pour un usage réel.

1. Objective

The purpose of this test plan is to define the testing strategy, scope, resources, and schedule for validating the Stock Management Web Application.
The goal is to ensure the application is stable, reliable, secure, and meets business requirements.

2. Application Overview

The application allows authenticated users to:

Manage products and stock

Register sales

Track revenue and KPIs via a dashboard

Tech stack

Frontend: React

Backend: Node.js / Express

Database: PostgreSQL

Automation: Cypress (E2E)

3. Scope
✅ In Scope

Authentication (Login / Logout)

Product management (CRUD)

Stock updates

Sales management

Dashboard KPIs & charts

UI validation

Error handling

Basic security checks

❌ Out of Scope

Performance & load testing

Penetration testing

Payment gateway integration

Multi-language validation

4. Test Types
Test Type	Description
Functional Testing	Validate business logic
UI Testing	Forms, messages, layout
Smoke Testing	Critical flows
Regression Testing	After fixes
API Testing	Backend validation
Security Testing	Basic input validation
Automation Testing	Cypress E2E
5. Test Environment
Component	Value
OS	Windows 10
Browser	Chrome
Frontend	React
Backend	Node.js
Database	PostgreSQL
Tools	Cypress, GitHub
6. Entry & Exit Criteria
Entry Criteria

Application deployed

Test environment ready

Requirements available

Exit Criteria

All critical test cases executed

No blocking or critical defects

Test report completed

7. Risks & Mitigation
Risk	Mitigation
Incomplete requirements	Exploratory testing
Environment instability	Smoke tests
Data inconsistency	DB validation
8. Deliverables

Test Plan

Test Cases (Excel)

Bug Reports

Automation Mapping

Test Summary Report