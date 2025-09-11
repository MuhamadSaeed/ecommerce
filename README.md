
# E-commerce Website

## Overview
This is a full stack E-commerce website where users can browse products, register, login, and manage their shopping cart. Admins can add, update, or delete products. The site uses REST APIs to connect the front-end and back-end.

## Features
- User authentication: register & login
- Browse products by categories
- View detailed product information
- Manage cart: add, remove, update items
- Admin panel: add, update, delete products
- Front-end built with Next.js, TypeScript, and Tailwind CSS
- Back-end built with PHP and MySQL
- REST APIs for front-back integration
- Stripe integration: users can securely checkout and pay via Stripe

## Technologies Used
- **Front-End:** Next.js, React, TypeScript, Tailwind CSS  
- **Back-End:** PHP, MySQL  
- **Other:** REST APIs, CRUD operations, Authentication  

## Installation

### Set up the back end:
- Copy the back end folder (PHP files) into your local server directory (e.g., `htdocs` if using XAMPP).  
- Make sure MySQL is running.  
- Import the provided database schema into your MySQL database.  

### Set up the front end:
- Navigate to the front-end folder in terminal:  
  ```bash
  cd frontend-folder
  ```
- Install the required packages:  
  ```bash
  npm install
  ```

### Configure API links (if needed):
- Open the front-end code and check all fetch URLs. Make sure they point to your local back-end server.  
- Example: `http://localhost:8000/backend/app-api/get-products.php`

### Run the front-end application:
```bash
npm run dev
```
- Open your browser and go to your localhost `http://localhost:3000` to view the website.

### Optional for deployment:
- If you want to deploy it live, update the API links to point to your live backend server.  
- Ensure the live server supports PHP and MySQL.

## GitHub
- GitHub code: [GitHub](https://github.com/MuhamadSaeed/ecommerce)  
