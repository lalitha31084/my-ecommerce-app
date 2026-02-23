# 🛍️ Next.js E-Commerce Catalog with SSR & NextAuth.js

## 👩‍💻 Candidate Information
- **Name:** Beri Lalitha Devi  
- **Domain:** Backend Development | Frontend Development  
- **Difficulty Level:** Intermediate  
- **Industry:** E-commerce / Retail  
- **Submission Date:** 21 Feb 2026  

---

## 📌 Project Overview

This project is a fully containerized, production-ready e-commerce catalog application built using **Next.js (Pages Router)**.

The application demonstrates:

- Server-Side Rendering (SSR)
- Full-stack API development using Next.js API Routes
- Authentication with NextAuth.js (OAuth)
- PostgreSQL database integration with Prisma ORM
- Secure protected routes using middleware
- Server-side search and pagination
- Shopping cart management with validation
- Dockerized setup with automated database seeding
- Test-ready UI with `data-testid` instrumentation

This project showcases modern full-stack development practices within the Next.js ecosystem.

---

## 🛠️ Technology Stack

### Frontend
- Next.js
- React
- Tailwind CSS
- SWR (for client-side state management)

### Backend
- Next.js API Routes
- Prisma ORM
- Zod (validation)

### Database
- PostgreSQL

### Authentication
- NextAuth.js (OAuth with GitHub)

### DevOps
- Docker
- Docker Compose

---

## ���️ Architecture Overview

The application follows a Backend-for-Frontend (BFF) architecture:

Client (Browser)  
↓  
Next.js Pages (SSR)  
↓  
API Routes (`/api/*`)  
↓  
Prisma ORM  
↓  
PostgreSQL Database  

All backend logic is implemented within the same Next.js application using API routes.

---

## 📂 Project Structure

```text
MY-ECOMMERCE-APP
│
├── .git
├── components
│
├── lib
│   └── prisma.js
│
├── node_modules
│
├── pages
│   ├── api
│   │   ├── auth
│   │   │   └── [...nextauth].js
│   │   └── cart.js
│   │
│   ├── products
│   │   └── [id].js
│   │
│   ├── _app.js
│   ├── cart.js
│   └── index.js
│
├── prisma
│   ├── migrations
│   ├── schema.prisma
│   ├── seed.js
│   └── seed.ts
│
├── styles
│   └── globals.css
│
├── .dockerignore
├── .env
├── .gitignore
├── docker-compose.yml
├── Dockerfile
└── middleware.js
└── README.md
```

---

## �� Docker Setup (Fully Automated)

The entire application runs using a single command:

```bash
docker-compose up --build
```

### Services Defined

#### 1. Database Service (`db`)
- PostgreSQL 15
- Healthcheck enabled
- Automatically executes seed scripts
- Port `5432` exposed

#### 2. Application Service (`app`)
- Built using Dockerfile
- Waits for database health before starting
- Runs on port `3000`

The app service depends on the database service using:

```yaml
depends_on:
  db:
    condition: service_healthy
```

---

## 🗄️ Database Schema (Prisma)

The database is modeled using Prisma ORM.

### Models Implemented
- User (NextAuth compatible)
- Product
- Cart
- CartItem

### Product Model Example

```prisma
model Product {
  id          String   @id @default(cuid())
  name        String
  description String
  price       Float
  imageUrl    String
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

Database migrations are applied using:

```bash
npx prisma migrate dev
```

---

## 🔐 Authentication (NextAuth.js)

Authentication is implemented using NextAuth.js with:

- GitHub OAuth Provider
- Prisma Adapter
- Database-backed sessions

### Authentication Routes
- `/api/auth/signin`
- `/api/auth/providers`
- `/api/auth/signout`

After login, user, account, and session records are stored in the database.

---

## 🖥️ Server-Side Rendering (SSR)

### Product Listing Page (`/`)
- Uses `getServerSideProps`
- Fetches products from the database on every request
- Displays product name, price, and image
- Supports:
  - Search (`?q=keyword`)
  - Pagination (`?page=2`)

### Product Detail Page (`/products/[id]`)
- Dynamic routing
- Uses `getServerSideProps`
- Returns 404 if product not found
- Displays name, description, price, and image

SSR ensures that fresh data is fetched on every request.

---

## 🛒 Shopping Cart API (Protected)

All cart routes are protected and require authentication.

### Endpoints

#### `GET /api/cart`
Fetch current user's cart.

#### `POST /api/cart`
Add item to cart.

Request Body:
```json
{
  "productId": "string",
  "quantity": 1
}
```

#### `DELETE /api/cart`
Remove item from cart.

---

## ✅ API Validation

All request bodies are validated using **Zod**.

- Invalid payload → `400 Bad Request`
- Unauthenticated request → `401 Unauthorized`

This ensures data integrity and security.

---

## 🔒 Route Protection (Middleware)

The `/cart` page is protected using `middleware.js`.

If the user is not authenticated:
- They are redirected to `/api/auth/signin`

Authenticated users can access the cart page.

---

## 🔍 Server-Side Search

Search is implemented via URL query parameter:

```text
/?q=laptop
```

The search:
- Filters products by name or description
- Case-insensitive matching
- Handled inside `getServerSideProps`

If no search term is provided:
- All products are displayed.

---

## 📄 Server-Side Pagination

Pagination is implemented using:

```text
/?page=2
```

Prisma uses:
- `skip`
- `take`

The UI includes:
- Next Page button
- Previous Page button

---

## 🧪 `data-testid` Coverage

All required elements include `data-testid` attributes.

### Product Listing Page
- `search-input`
- `search-button`
- `product-card-{productId}`
- `add-to-cart-button-{productId}`
- `pagination-next`
- `pagination-prev`

### Product Detail Page
- `product-name`
- `product-price`
- `product-description`
- `add-to-cart-button`

### Cart Page
- `cart-item-{productId}`
- `remove-item-button-{productId}`
- `quantity-input-{productId}`
- `cart-total`

### Authentication
- `signin-button`
- `signout-button`

---

## 📄 Environment Variables (`.env.example`)

```env
DATABASE_URL="postgresql://user:password@db:5432/ecommerce?schema=public"

NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_secret_here

GITHUB_ID=
GITHUB_SECRET=
```

No real credentials are committed.

---

## 📄 `submission.json`

```json
{
  "testUser": {
    "email": "test.user@example.com",
    "name": "Test User"
  }
}
```

This test user is seeded automatically.

---

## 🚀 How to Run the Project

### Step 1: Clone Repository
```bash
git clone <repository-url>
cd my-ecommerce-app
```

### Step 2: Start Services
```bash
docker-compose up --build
```

### Step 3: Open Browser
```text
http://localhost:3000
```

---

## ✅ Core Requirements Fulfilled

✔ Fully containerized using Docker & Docker Compose  
✔ PostgreSQL database with Prisma schema  
✔ OAuth authentication using NextAuth.js  
✔ Protected routes using middleware  
✔ Server-Side Rendering for listing & product pages  
✔ Server-side search and pagination  
✔ Cart API with Zod validation  
✔ Automated database seeding  
✔ `data-testid` instrumentation for automated testing  

---

## 🎯 Learning Outcomes

- Implementing SSR in Next.js
- Building full-stack apps using API Routes
- Integrating OAuth authentication
- Designing relational database schemas
- Writing secure validated APIs
- Dockerizing full-stack applications
- Implementing middleware route protection
- Structuring scalable e-commerce applications

---

## 📌 Future Enhancements

- Payment gateway integration (Stripe)
- Admin dashboard
- Order management system
- Inventory tracking
- Redis caching
- CI/CD pipeline
- Production deployment (AWS/Vercel)