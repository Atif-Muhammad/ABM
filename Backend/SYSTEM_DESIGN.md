# ABM E-Commerce System Design & Diagrams

This document outlines the architectural design, data structure, and functional requirements of the ABM E-Commerce platform using high-fidelity text-based drawings.

---

## 🏗️ Entity-Relationship (ER) Diagram

The following text-drawing illustrates the data models and their primary attributes within the MongoDB database.

```text
+-----------------------+       +-----------------------+       +-----------------------+
|         ADMIN         |       |        PRODUCT        |       |       SETTINGS        |
+-----------------------+       +-----------------------+       +-----------------------+
| * username (PK)       |       | * slug (PK)           |       | * key (PK)            |
| - password            |       | - name                |       | - value               |
| - createdAt           |       | - model               |       +-----------------------+
+-----------------------+       | - category            |
                                | - description         |
                                | - price               |
                                | - specifications[]    |
                                | - images[ {url, isP} ]|
                                | - status              |
                                | - whatsappLink        |
                                | - createdAt           |
                                +-----------------------+

+-----------------------+       +-----------------------+       +-----------------------+
|      HERO_SLIDE       |       |      TEAM_MEMBER      |       |  CONTACT_SUBMISSION   |
+-----------------------+       +-----------------------+       +-----------------------+
| - title               |       | - name                |       | - name                |
| - subtitle            |       | - position            |       | - email               |
| - imageUrl            |       | - bio                 |       | - phone               |
| - linkUrl             |       | - photoUrl            |       | - message             |
| - linkText            |       | - order               |       | - isRead              |
| - isActive            |       +-----------------------+       | - createdAt           |
| - order               |                                       +-----------------------+
+-----------------------+
```

### 📋 ER Explanation
1.  **ADMIN**: Stores credentials for backend access. Every administrator has full access to the system management routes.
2.  **PRODUCT**: The core entity. Includes metadata like `slug` for SEO-friendly URLs and `specifications` for technical details. It supports multiple images, with one marked as primary.
3.  **HERO_SLIDE**: Managed independently to control the visual marketing on the home page.
4.  **TEAM_MEMBER**: Contains leadership profiles shown on the "About Us" page.
5.  **CONTACT_SUBMISSION**: Records user inquiries. Admins can mark these as read or delete them after processing.
6.  **SETTINGS**: A flexible key-value store for site-wide data like Office Location, Phone, and Email.

---

## 🎯 Use-Case Diagram

The following text-drawing defines the interactions between the different users (Actors) and the platform.

```text
   ACTORS                               SYSTEM BOUNDARY (ABM Platform)
   ======                               ==============================

                              +-----------------------------------------------------+
     O                        |                                                     |
    /|\  -------------------> | [ UC1: Browse Products & Categories               ] |
    / \                       |                                                     |
  Public                      | [ UC2: View Technical Specifications              ] |
  Visitor                     |                                                     |
                              | [ UC3: Submit Inquiry Form (Contact)              ] |
                              |                                                     |
                              | [ UC4: View Team & Leadership Info                ] |
                              |                                                     |
                              +-----------------------------------------------------+
                                         | Requires |
                                         v Auth     |
                              +---------------------v-------------------------------+
     O                        |                                                     |
    /|\  -------------------> | [ UC5: Authenticate / Login (JWT)                 ] |
    / \                       |                                                     |
Administrator                 | [ UC6: Manage Inventory (Add/Edit/Delete Products)] |
                              |                                                     |
                              | [ UC7: Manage Team Profiles & Staff Information   ] |
                              |                                                     |
                              | [ UC8: Manage Marketing Slides (Hero Slider)      ] |
                              |                                                     |
                              | [ UC9: Update Site-Wide Contact & About Info      ] |
                              |                                                     |
                              | [ UC10: Create & Manage Other Admin Accounts      ] |
                              |                                                     |
                              +-----------------------------------------------------+
```

### 📋 Use-Case Explanation
*   **Public Visitor**:
    *   **UC1 & UC2**: Accesses the product catalog to find equipment.
    *   **UC3**: Directly engages with the business through the contact form.
    *   **UC4**: Researches the company leadership and vision.
*   **Administrator**:
    *   **UC5**: The gateway to all management functions. Security is enforced via JWT tokens.
    *   **UC6 - UC10**: Full CRUD (Create, Read, Update, Delete) control over site content, ensuring the platform stays up-to-date with new machines, staff changes, and marketing campaigns.
