# ShopSphere — Full-Stack MERN E-commerce Application

ShopSphere is a sample full-stack e-commerce application built with the **MERN stack**: MongoDB, Express.js, React, and Node.js.

The project demonstrates the core workflow of an online store. Visitors can browse products, search and filter the catalog, create an account, add products to a shopping cart, and place a demo order. Administrators can manage products and update order statuses through a protected admin area.

ShopSphere is designed as a **learning and portfolio project**. It provides a practical codebase for studying frontend development, REST API design, database models, authentication, authorization, and full-stack debugging.

> **Demo-only checkout:** The checkout flow creates an order in the database but does not process real payments. Do not use this project to collect real customer information or payments without completing the security and production-readiness work described below.

---

## Table of Contents

- [Project Introduction](#project-introduction)
- [Main Features](#main-features)
- [Technology Stack](#technology-stack)
- [How the Application Works](#how-the-application-works)
- [Project Structure](#project-structure)
- [Requirements](#requirements)
- [Installation and Setup](#installation-and-setup)
- [Environment Variables](#environment-variables)
- [Demo Administrator Account](#demo-administrator-account)
- [API Endpoints](#api-endpoints)
- [How to Test the Application Manually](#how-to-test-the-application-manually)
- [Known Limitations](#known-limitations)
- [Recommended Improvements](#recommended-improvements)
- [Learning Objectives](#learning-objectives)
- [License](#license)

---

## Project Introduction

Many online stores have two main sides:

1. **Customer storefront:** Customers discover products, add items to a cart, and place orders.
2. **Administration area:** Store administrators manage the product catalog and process customer orders.

ShopSphere brings these two sides together in one application.

The React frontend communicates with an Express.js REST API. The API uses Mongoose to read and write data in MongoDB. Authentication is handled with JSON Web Tokens (JWT), and passwords are hashed with bcrypt before they are stored.

The application is separated into a frontend and a backend so that each part can be developed, tested, and maintained independently.

## Main Features

### Customer features

- Browse the product catalog.
- Search for products and filter by category.
- View individual product details.
- Register a new account and log in.
- Add products to a shopping cart.
- Update item quantities and remove items from the cart.
- Complete a demo checkout and create an order.
- View personal order history.

### Administrator features

- Access protected administrator functionality.
- View the product catalog in the admin area.
- Create new products.
- Edit existing products.
- Delete products.
- View customer orders.
- Update order statuses.

### Technical features

- React single-page application with client-side routing.
- Express.js REST API.
- MongoDB database with Mongoose models.
- JWT-based authentication.
- Password hashing with bcrypt.
- Middleware for authentication and administrator authorization.
- Shared frontend state for the user session and shopping cart.
- Sample database records created by a seed script.

---

## Technology Stack

| Area | Technology | Purpose |
|---|---|---|
| Frontend | React 18 | User interface |
| Frontend tooling | Vite | Development server and build tool |
| Routing | React Router | Navigation between pages |
| Styling | Tailwind CSS and CSS | Application styling |
| Backend | Node.js | JavaScript runtime |
| API framework | Express.js | REST API and server routes |
| Database | MongoDB | Persistent application data |
| Database modeling | Mongoose | Schemas and database operations |
| Authentication | JSON Web Token | Authenticated API requests |
| Password security | bcryptjs | Password hashing |
| API logging | Morgan | HTTP request logging |

---

## How the Application Works

The application follows a frontend–backend–database architecture.

```text
Customer or Administrator
          |
          v
   React Frontend
   (Vite + React Router)
          |
          | HTTP requests to REST API
          v
   Express.js Backend
          |
          +---- Authentication middleware
          |
          +---- Controllers and business logic
          |
          v
      Mongoose
          |
          v
       MongoDB
```

### Authentication flow

1. A user submits registration or login details through the React interface.
2. The backend validates the request and checks the user record.
3. Passwords are stored as bcrypt hashes, not as plain text.
4. After successful login, the server issues a JWT.
5. Protected API requests include the token for authentication.
6. Administrator routes additionally check the user's role.

### Shopping and order flow

1. A customer browses the product catalog.
2. The customer adds products to the cart.
3. Cart contents are maintained in the browser.
4. At checkout, the frontend submits the order request.
5. The backend validates the products and creates an order.
6. The customer can view the order in their order history.
7. An administrator can view orders and update their status.

---

## Project Structure

```text
shopsphere-mern/
|
+-- client/
|   +-- index.html
|   +-- package.json
|   +-- vite.config.js
|   +-- tailwind.config.js
|   +-- postcss.config.js
|   +-- src/
|       +-- main.jsx
|       +-- api.js
|       +-- styles.css
|       +-- context/
|       |   +-- StoreContext.jsx
|       +-- components/
|       |   +-- Layout.jsx
|       |   +-- ProductCard.jsx
|       +-- pages/
|           +-- Home.jsx
|           +-- Shop.jsx
|           +-- Product.jsx
|           +-- Cart.jsx
|           +-- Checkout.jsx
|           +-- Auth.jsx
|           +-- Orders.jsx
|           +-- Admin.jsx
|
+-- server/
|   +-- package.json
|   +-- .env.example
|   +-- src/
|       +-- server.js
|       +-- seed.js
|       +-- config/
|       |   +-- db.js
|       +-- controllers/
|       |   +-- authController.js
|       |   +-- productController.js
|       |   +-- orderController.js
|       +-- middleware/
|       |   +-- auth.js
|       +-- models/
|       |   +-- User.js
|       |   +-- Product.js
|       |   +-- Order.js
|       +-- routes/
|       |   +-- authRoutes.js
|       |   +-- productRoutes.js
|       |   +-- orderRoutes.js
|       +-- utils/
|           +-- token.js
|
+-- README.md
+-- .gitignore
```

### Important folders

- `client/src/pages/` contains the main application pages.
- `client/src/components/` contains reusable interface components.
- `client/src/context/` contains shared user and cart state.
- `server/src/models/` contains the MongoDB/Mongoose data models.
- `server/src/controllers/` contains request-handling and business logic.
- `server/src/routes/` defines the API endpoints.
- `server/src/middleware/` contains authentication and authorization middleware.
- `server/src/config/` contains database connection configuration.

---

## Requirements

Install the following before starting:

- **Node.js 18.18 or newer** (Node.js 20 LTS is recommended).
- **npm**, which is included with Node.js.
- **MongoDB Community Server** running locally, or a MongoDB Atlas database.
- A code editor such as Visual Studio Code.

Check your Node.js and npm versions:

```bash
node -v
npm -v
```

---

## Installation and Setup

Open a terminal in the project directory. You will run the backend and frontend in two separate terminals.

### 1. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder by copying `.env.example`.

**Windows PowerShell:**

```powershell
Copy-Item .env.example .env
```

**macOS / Linux:**

```bash
cp .env.example .env
```

Open `server/.env` and configure the values. At minimum, set your MongoDB connection string and a long, random JWT secret.

### 2. Seed the sample database

Make sure MongoDB is running, then run this command from the `server` directory:

```bash
npm run seed
```

The seed script inserts sample products and creates the demo administrator account. **Important:** the script clears the existing products collection before inserting its sample products. Do not run it against a database containing product data you want to keep.

### 3. Start the backend server

Still inside the `server` directory:

```bash
npm run dev
```

The backend API runs at:

```text
http://localhost:5000
```

You can check the API health endpoint at:

```text
http://localhost:5000/api/health
```

### 4. Install and start the frontend

Open a **second terminal** in the project root, then run:

```bash
cd client
npm install
npm run dev
```

Vite starts the frontend at:

```text
http://localhost:5173
```

Open that address in your browser.

### 5. Build the frontend

To check whether the frontend can be built for production:

```bash
cd client
npm run build
```

The generated production files are placed in the `client/dist` directory.

---

## Environment Variables

The backend uses the following variables in `server/.env`:

| Variable | Description | Example |
|---|---|---|
| `PORT` | Backend server port | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/shopsphere` |
| `JWT_SECRET` | Secret used to sign authentication tokens | Use a long, random secret |
| `CLIENT_URL` | Frontend origin allowed by the backend | `http://localhost:5173` |

Example local configuration:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/shopsphere
JWT_SECRET=replace-this-with-a-long-random-secret
CLIENT_URL=http://localhost:5173
```

Do not commit your real `.env` file or production secrets to GitHub. The repository includes `.env.example` as a configuration template.

If the frontend needs to connect to an API hosted at a different address, create `client/.env` and set:

```env
VITE_API_URL=http://localhost:5000/api
```

---

## Demo Administrator Account

After running the seed script, use this account to explore the administrator area:

```text
Email:    admin@shopsphere.demo
Password: Admin12345!
```

This is a public demo credential. Change or remove the demo administrator account before any public deployment. Never use this password for a real account.

To test customer functionality, register a separate customer account through the application.

---

## API Endpoints

The API base URL is `http://localhost:5000/api`.

### Authentication

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/auth/register` | Public | Register a customer |
| POST | `/auth/login` | Public | Log in |
| GET | `/auth/me` | Authenticated | Get the current user |

### Products

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/products` | Public | List, search, and filter products |
| GET | `/products/:id` | Public | Get product details |
| POST | `/products` | Admin | Create a product |
| PATCH | `/products/:id` | Admin | Update a product |
| DELETE | `/products/:id` | Admin | Delete a product |

### Orders

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/orders` | Authenticated | Create an order |
| GET | `/orders/mine` | Authenticated | Get the current customer's orders |
| GET | `/orders` | Admin | Get all orders |
| PATCH | `/orders/:id/status` | Admin | Update an order status |

### Health check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check whether the API server is running |

---

## How to Test the Application Manually

Use this walkthrough to demonstrate the main user journeys.

### Customer walkthrough

1. Open `http://localhost:5173`.
2. Browse the home page and product catalog.
3. Search for a product or select a category.
4. Open a product details page.
5. Add the product to the shopping cart.
6. Register a new customer account or log in.
7. Open the cart and adjust quantities.
8. Continue to checkout and place a demo order.
9. Open the order history page and confirm that the order appears.

### Administrator walkthrough

1. Sign out of the customer account.
2. Log in with the demo administrator credentials.
3. Open the Admin area.
4. Create a sample product.
5. Edit the product details.
6. Delete a test product.
7. Open the order management area.
8. Update an order's status.

### Important test cases to try

- Attempt to open an administrator route as a normal customer.
- Try logging in with an incorrect password.
- Try registering with an email address that already exists.
- Search for a product that does not exist.
- Add more than one product to the cart.
- Refresh the browser and check whether the cart remains available.
- Try creating an order without being logged in.

These cases are useful for practicing debugging, authorization checks, validation, and error handling.

---

## Known Limitations

This is a starter project, not a production-ready commerce platform.

- Checkout creates an order but does not charge a payment method.
- The cart is stored in browser `localStorage`; it is not synchronized between devices.
- Product images use sample external image URLs.
- The project does not include a complete automated test suite.
- Multi-product order creation is not implemented as a fully atomic MongoDB transaction.
- Production-grade monitoring, logging, and deployment configuration have not been added.
- The demo administrator credentials must not be used in a public production environment.

---

## Recommended Improvements

The following tasks would make this project stronger as a professional portfolio and software-engineering exercise:

1. **Automated testing:** Add Jest and Supertest tests for authentication, product permissions, cart calculations, stock validation, and order creation.
2. **Input validation:** Add Zod or Joi validation to API request bodies and query parameters.
3. **Inventory consistency:** Use MongoDB transactions for order creation and stock updates.
4. **Pagination:** Add server-side pagination and sorting to the product catalog.
5. **Product image uploads:** Use a storage service instead of relying only on external image URLs.
6. **Real payments:** Integrate a payment provider's hosted checkout and verify payment webhooks on the backend before marking orders as paid.
7. **Security hardening:** Add rate limiting, security headers, carefully configured CORS, and secure session/token handling.
8. **User experience:** Improve accessibility and add consistent loading, empty, and error states.
9. **Continuous integration:** Add a GitHub Actions workflow to run tests and builds on every pull request.
10. **Deployment:** Deploy the frontend, backend, and database using suitable hosting services and environment-specific configuration.

---

## Learning Objectives

By exploring and extending ShopSphere, you can practice:

- Building reusable React components.
- Managing application state with React Context.
- Connecting a frontend to a REST API.
- Designing MongoDB schemas with Mongoose.
- Creating Express routes and controllers.
- Implementing JWT authentication.
- Hashing passwords securely.
- Applying role-based authorization.
- Debugging full-stack application errors.
- Writing and evaluating automated tests.
- Reviewing AI-generated code and checking whether its changes work correctly.

For an AI coding assistant evaluation role, a particularly useful exercise is to ask an AI assistant to make one small change, inspect the code it produces, run the application, test the behavior, and explain whether the solution is correct.

---

## License

This project is provided as a learning and portfolio starter. Add a specific open-source license file before distributing or reusing it under a formal license.
