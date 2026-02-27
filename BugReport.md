# 🐞 Bug Reports – Smart Stock Manager

---

## BUG-001 – Login fails with valid credentials

**Project:** Smart Stock Manager  
**Type:** Bug  
**Priority:** High  
**Severity:** Critical  
**Environment:** Windows 10 / Chrome / Localhost  

### Description
User is unable to login using valid credentials.

### Steps to Reproduce
1. Navigate to `/login`
2. Enter valid email and password
3. Click Login

### Expected Result
User should be redirected to dashboard.

### Actual Result
Error message displayed: "Invalid credentials"

### Attachments
Screenshot / Video

---

## BUG-002 – Product stock not updated after sale

**Priority:** Medium  
**Severity:** Major  

### Steps
1. Create product
2. Make a sale
3. Return to product list

### Expected
Stock quantity decreases.

### Actual
Stock remains unchanged.

---

## BUG-003 – Empty product form can be submitted

**Priority:** Low  
**Severity:** Minor  

### Steps
1. Open Add Product
2. Leave fields empty
3. Click Save

### Expected
Validation errors.

### Actual
Product saved with empty values.

---

✅ Status: Open  
✅ Assigned: Hatem Elemezlini QA Engineer  
