
# 🛒 E-Commerce API

A simple RESTful E-Commerce API built using **Node.js**, **Express.js**, and **MongoDB/Supabase** for managing products.

## 🚀 Features

- View all products
- View a single product
- Add a new product
- Update product details
- Delete a product
- REST API

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB / Supabase PostgreSQL
- JavaScript

## 📂 Project Structure

```
ecommerce/
│── index.js
│── db.js
│── .env
│── package.json
│── .gitignore
```

## 📦 Installation

Clone the repository

```bash
git clone https://github.com/your-username/ecommerce.git
```

Go to the project folder

```bash
cd ecommerce
```

Install dependencies

```bash
npm install
```

Start the server

```bash
node index.js
```

The server will run on:

```
http://localhost:5000
```

## 📌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | Home Route |
| GET | /products | Get all products |
| GET | /products/:id | Get product by ID |
| POST | /products | Add new product |
| PUT | /products/:id | Update product |
| DELETE | /products/:id | Delete product |

## 📥 Sample Product

```json
{
  "name": "Wireless Mouse",
  "price": 799,
  "category": "Electronics",
  "stock": 20
}
```

## 👨‍💻 Author

**Anoop A**

GitHub: https://github.com/anoopcodehack

## 📄 License

This project is licensed under the MIT License.