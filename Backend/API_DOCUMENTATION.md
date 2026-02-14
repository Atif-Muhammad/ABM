# ABM E-Commerce Backend API Documentation

This document provides a comprehensive overview of all available API endpoints in the ABM E-Commerce backend.

## Base URL
- **Local**: `http://localhost:3000`
- **Prefix**: All paths are relative to the domain root.

---

## 🌎 Public API Routes
These endpoints do not require authentication and are used by the main website.

### 1. Products (`/api/products`)
*   **GET `/`**
    *   **Description**: Fetch all active products.
    *   **Query Parameters**: 
        *   `category`: Filter by category name.
        *   `status`: Filter by status (defaults to `active`).
        *   `search`: Text search across name, model, and description.
        *   `limit`: Number of items per page.
        *   `page`: Page number for pagination.
        *   `random`: Set to `true` for random sampling.
*   **GET `/:slug`**
    *   **Description**: Fetch full details of a single product using its URL slug.
*   **GET `/id/:id`**
    *   **Description**: Fetch product details by its database ID.

### 2. Hero Slides (`/api/hero-slides`)
*   **GET `/`**
    *   **Description**: Fetch all active slides for the home page hero slider. Ordered by the `order` field.

### 3. Team Members (`/api/team`)
*   **GET `/`**
    *   **Description**: Fetch all members of the leadership/management team.

### 4. Contact Form (`/api/contact`)
*   **POST `/`**
    *   **Description**: Submit a new contact message from the website.
    *   **Payload**: `{ name, email, phone, message }`

### 5. Site Settings (`/api/settings`)
*   **GET `/`**
    *   **Description**: Fetch public site configurations (e.g., location, phone, email) as a simple key-value object.

---

## 🔒 Admin API Routes
All routes except login require a valid JWT token in the `Authorization: Bearer <token>` header.

### 1. Authentication (`/admin/auth`)
*   **POST `/login`**
    *   **Description**: Authenticate an admin and receive a JWT token.
    *   **Payload**: `{ username, password }`
*   **GET `/verify`**
    *   **Description**: Verify if the current session token is still valid.

### 2. Administrator Management (`/admin/api/admins`)
*   **GET `/`**: List all admin accounts.
*   **POST `/`**: Create a new administrator.
*   **PUT `/:id`**: Update username or reset password for an admin.
*   **DELETE `/:id`**: Remove an administrator account.

### 3. Product Management (`/admin/api/products`)
*   **GET `/`**: Fetch all products (includes inactive ones).
*   **POST `/`**: Create a new product with image uploads (max 5).
*   **PUT `/:id`**: Update product details.
*   **DELETE `/:id`**: Completely remove a product.
*   **POST `/:id/images`**: Add more images to an existing product.
*   **DELETE `/:id/images/:imageId`**: Remove a specific image.
*   **PUT `/:id/images/:imageId/primary`**: Set a specific image as the main product photo.

### 4. Hero Slider Management (`/admin/api/hero-slides`)
*   **GET `/`**: List all slides.
*   **POST `/`**: Create a slide with image upload.
*   **PUT `/:id`**: Update slide content or status.
*   **DELETE `/:id`**: Remove a slide.

### 5. Team Management (`/admin/api/team`)
*   **GET `/`**: List all team members.
*   **POST `/`**: Add a new team member with photo upload.
*   **PUT `/:id`**: Update member details or photo.
*   **DELETE `/:id`**: Remove a team member.

### 6. Contact Submissions (`/admin/api/contacts`)
*   **GET `/`**: View all messages received via the contact form.
*   **PUT `/:id/read`**: Mark a specific message as read.
*   **DELETE `/:id`**: Remove a message from the system.

### 7. Global Settings (`/admin/api/settings`)
*   **GET `/`**: Fetch all settings in a list format.
*   **PUT `/`**
    *   **Description**: Bulk update multiple settings at once.
    *   **Payload**: `{ key1: "value1", key2: "value2" }`
