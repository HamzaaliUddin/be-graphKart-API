# GraphKart API

A scalable, production-ready **E-commerce GraphQL Backend API** built with **Node.js, Express, TypeScript, GraphQL (Apollo Server v4), and MongoDB (Mongoose)**.

The codebase follows a **modular, feature-based clean architecture** with strict separation of concerns: every feature has its own model, GraphQL schema, resolver, service, and validation layers.

---

## ✨ Features

- 🔐 **Authentication** — Sign up, sign in, JWT, bcrypt password hashing
- 👤 **Profile** — Get / update authenticated user's profile
- 📦 **Products** — Full CRUD, pagination, filtering, sorting, full-text search
- 🗂️ **Collections** — Full CRUD with featured flag
- 🏷️ **Brands** — Full CRUD
- 🖼️ **Banners** — Full CRUD with positions and scheduling
- 🛒 **Cart** — Add / update / remove items, total computation
- 🛡️ **Role-based access** — Admin vs. User
- ✅ **Zod validation** at every resolver entry point
- 🚦 **Rate limiting**, **Helmet** security headers, **CORS**
- 📜 **Winston logger** with env-aware formatting
- 🐳 **Docker / docker-compose** ready
- 🌱 **Seed script** with sample admin, user, brands, collections, banners, products, and cart
- 🧪 **GraphQL Playground / Apollo Sandbox** enabled

---

## 🗂️ Project Structure

```
src/
├── config/                 # env + database connection
│   ├── env.ts
│   └── database.ts
├── graphql/                # cross-module GraphQL plumbing
│   ├── context.ts          # builds per-request GraphQL context (user, req, res)
│   ├── root.schema.ts      # base scalars, Query/Mutation roots, PaginationInput
│   └── schema.ts           # aggregates module typeDefs + resolvers
├── middlewares/
│   ├── auth.middleware.ts  # requireAuth / requireRole / requireAdmin
│   ├── error.middleware.ts # express + GraphQL error formatters
│   └── rateLimit.middleware.ts
├── modules/                # feature-based modules (auth, profile, product, ...)
│   └── <feature>/
│       ├── <feature>.model.ts
│       ├── <feature>.schema.ts      # GraphQL typeDefs
│       ├── <feature>.resolver.ts
│       ├── <feature>.service.ts     # business logic
│       └── <feature>.validation.ts  # Zod schemas
├── seed/
│   └── seed.ts
├── types/
│   └── index.ts            # shared TS types (GraphQLContext, Role, ...)
├── utils/
│   ├── errors.ts           # GraphQL-aware AppError + helpers
│   ├── jwt.ts
│   ├── logger.ts           # winston
│   ├── pagination.ts
│   ├── password.ts         # bcrypt
│   └── validate.ts         # Zod runner that throws BadRequestError
├── app.ts                  # Express + Apollo wiring
└── server.ts               # bootstrap + graceful shutdown
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js **20+**
- MongoDB **6+** (local or Docker)

### 1. Install

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
# edit JWT_SECRET, MONGO_URI, etc.
```

### 3. Seed the database

```bash
npm run seed
```

This creates:

| Account | Email                  | Password  | Role  |
| ------- | ---------------------- | --------- | ----- |
| Admin   | `admin@graphkart.dev`  | `Admin@123` | ADMIN |
| User    | `user@graphkart.dev`   | `User@123`  | USER  |

…plus brands, collections, banners, sample products, and a sample cart for the demo user.

### 4. Run

```bash
# dev (hot reload via ts-node-dev)
npm run dev

# production build
npm run build && npm start
```

GraphQL endpoint: <http://localhost:4000/graphql>
Playground / Apollo Sandbox: same URL in a browser.
Health check: <http://localhost:4000/health>

---

## 🐳 Docker

```bash
# starts mongo + api together
docker compose up --build
```

The API listens on `http://localhost:4000` and Mongo on `27017`. Run the seed against the running container with:

```bash
docker compose exec api node dist/seed/seed.js
# or, before the build stage runs seed locally pointed at the docker mongo:
MONGO_URI=mongodb://localhost:27017/graphkart npm run seed
```

---

## 🔑 Authentication

Send the JWT in the `Authorization` header:

```
Authorization: Bearer <token>
```

Tokens are returned by `signUp` and `signIn` mutations.

---

## 📡 Sample Queries

### Sign in

```graphql
mutation {
  signIn(input: { email: "admin@graphkart.dev", password: "Admin@123" }) {
    token
    user { id name email role }
  }
}
```

### List products with filtering & pagination

```graphql
query {
  products(
    filter: { search: "hoodie", isActive: true, minPrice: 10, maxPrice: 100 }
    pagination: { page: 1, limit: 10 }
    sort: { field: price, order: ASC }
  ) {
    total
    page
    totalPages
    items {
      id
      title
      price
      brand { name }
      collections { title }
    }
  }
}
```

### Add to cart (authenticated)

```graphql
mutation {
  addToCart(input: { productId: "<PRODUCT_ID>", quantity: 2 }) {
    id
    subtotal
    totalQuantity
    items { product { title } quantity priceAtAdd lineTotal }
  }
}
```

### Create a product (admin only)

```graphql
mutation {
  createProduct(input: {
    title: "New Product"
    slug: "new-product"
    price: 49.99
    stock: 25
    images: ["https://picsum.photos/seed/x/600"]
    tags: ["sample"]
  }) {
    id
    slug
  }
}
```

---

## 🧱 Architecture Notes

- **Clean separation:** resolvers contain *no* business logic — they validate input, enforce auth, then delegate to a service. Services own data access and rules. Models are persistence only.
- **SOLID-friendly:** each service is a small class with focused responsibilities; new modules just bolt on by adding a folder under `src/modules` and registering its schema/resolver in `src/graphql/schema.ts`.
- **Validation at the edge:** every mutation and filterable query input is validated by a Zod schema *before* it touches a service, so service methods can trust their inputs.
- **Error model:** `AppError` extends `GraphQLError` with proper HTTP status + extensions, so REST and GraphQL clients get coherent errors.
- **Pagination contract:** `PaginationInput` is shared across modules and every list response uses the same `{ items, total, page, limit, totalPages, hasNext, hasPrev }` shape.

---

## 🛠️ Scripts

| Script           | Purpose                                |
| ---------------- | -------------------------------------- |
| `npm run dev`    | Start in dev with hot reload           |
| `npm run build`  | Compile TypeScript to `dist/`          |
| `npm start`      | Run compiled server                    |
| `npm run seed`   | Wipe + reseed the database             |
| `npm run typecheck` | Type-check without emitting         |

---

## 🔒 Security

- Passwords hashed with **bcrypt** (configurable salt rounds).
- JWT signed with a secret of **≥ 16 chars** (validated at boot).
- **Helmet** sets secure HTTP headers.
- **express-rate-limit** throttles abusive clients.
- Validation rejects malformed payloads before they reach business logic.

---

## 📄 License

MIT
