# Flowprint (Universal Slip Generator & Batch Print Engine)

## Project Description

Flowprint is a front-end batch-printing and document generation engine that lets users build custom templates, ingest data from manual entry or bulk Excel uploads, and print perfect N-Up matrix layouts. It uses in-browser storage to manage templates, so it runs entirely in the browser without requiring a backend server.

## Problem Statement

Build a secure, client-side document generation interface that allows a user to:

* register/save custom sequential templates,
* fetch records via single Roll Number or bulk Excel/CSV files,
* manually enter batch data using dynamic forms,
* intercept and handle missing data automatically,
* and print highly optimized, precise layouts (2-Up, 4-Up, 6-Up, 8-Up), all while running locally.

## Features of the Project

* **Template Builder & Management**
  * Create sequential fields (e.g., Name, Roll Number, Seat)
  * Drag-and-drop style rearrangement of field order
  * Save and reuse templates instantly
* **Data Ingestion**
  * Smart-scanning for 10-digit institutional identifiers
  * Bulk upload support via Excel/CSV integration
  * Dynamic form generation for manual batch entry
* **Missing Data Intercept**
  * Pauses execution if required fields are missing
  * Prompts user for manual overrides
  * Automatically generates physical write-in lines for blank data
* **N-Up Imposition Printing**
  * CSS-enforced page layouts to eliminate paper waste
  * Support for A5, A6, Matrix, and Badge formats

## Technology Used

* **Programming languages**
  * HTML5
  * CSS3 (Tailwind CSS)
  * JavaScript (Vanilla JS)
* **Tools / runtime**
  * Browser (Chrome/Edge/Firefox)
  * SheetJS (`xlsx.full.min.js`) for client-side Excel parsing
* **Browser storage**
  * `localStorage` (saved templates)

## Project Structure

```text
flowprint/
├── index.html
├── style.css
├── script.js
├── 396x172-Logo.png
├── assets/
│   └── Poster.png
└── docs/
    └── Project_report.pdf
```

## Installation / Setup

1. Open `index.html` directly in any modern web browser.
2. You will see the **Welcome to Flowprint** dashboard.
3. Click **Create Template**:
   * Enter a name and define your fields, then click **Save Template**.
4. Select your template:
   * Go to **Saved Templates** and click **Use** on your desired layout.
5. Ingest data:
   * Choose **Fetch from Database** (Excel/Roll No) or **Enter Manually**.
6. Handle missing information (if applicable):
   * Fill in missing fields or leave them blank, then click **Continue Generation** →.
7. Generate documents:
   * The system will render the document slips on the screen.
8. Print:
   * Click **Print Document**, select your desired layout (e.g., `4-Up (A6)`), and print via the browser dialog.

## Sample Output

* **Template creation:** Custom JSON schema saved directly to browser storage.
* **Generated slips:** HTML cards displaying institution headers, user details, and dotted write-in lines for missing data.
* **Print Configuration:** A mathematically aligned CSS grid ensuring zero clipped borders (example layout: `layout-6up`).

---

**Credits**
Designed by **Team 404 Innovations** | CSE Data Science, Pragati Engineering College
* **Team Leader:** M. Varun Eswar
* **Team Members:** Vijay Kumar, Prasad
* **Mentor:** Mr. M V Rajesh sir
