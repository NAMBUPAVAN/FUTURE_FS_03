# 🛒 FreshMart Grocery Store Website

A modern and responsive **Full Stack Grocery Store Website** built using **HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB**. This project allows customers to browse grocery products, add items to the cart, register/login, and place orders. It also includes a backend API for managing products, users, and orders.

---

## 📌 Project Overview

FreshMart is an online grocery shopping platform designed for local grocery stores. It provides customers with a simple and user-friendly shopping experience while enabling store owners to manage products and customer orders efficiently.

---

## 🚀 Features

### Customer Features
- 🏠 Responsive Home Page
- 🛍️ Product Listing
- 🔍 Product Search
- 🛒 Shopping Cart
- ➕ Add to Cart
- ➖ Increase/Decrease Quantity
- 🗑️ Remove Products from Cart
- 👤 User Registration
- 🔐 User Login
- 📞 Contact Page
- 📱 Mobile Friendly Design

### Admin Features
- ➕ Add Products
- ✏️ Update Products
- ❌ Delete Products
- 📦 Manage Orders
- 👥 View Users

---

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Tools
- VS Code
- Git
- GitHub
- Postman

---

## 📁 Project Structure

```
FreshMart/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── productController.js
│   ├── userController.js
│   └── orderController.js
│
├── models/
│   ├── Product.js
│   ├── User.js
│   └── Order.js
│
├── routes/
│   ├── productRoutes.js
│   ├── userRoutes.js
│   └── orderRoutes.js
│
├── public/
│   ├── index.html
│   ├── products.html
│   ├── cart.html
│   ├── login.html
│   ├── register.html
│   ├── contact.html
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── app.js
│   │   ├── cart.js
│   │   └── login.js
│   └── images/
│
├── .env
├── package.json
├── server.js
└── README.md
```

---

## ⚙️ Installation

### Clone the Repository

```bash
git clone https://github.com/yourusername/FreshMart.git
```

### Navigate to Project Folder

```bash
cd FreshMart
```

### Install Dependencies

```bash
npm install
```

### Create Environment File

Create a `.env` file in the project root.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/freshmart
```

### Start the Server

```bash
npm run dev
```

or

```bash
npm start
```

---

## 🌐 API Endpoints

### Products

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/products | Get all products |
| GET | /api/products/:id | Get product by ID |
| POST | /api/products | Add new product |
| PUT | /api/products/:id | Update product |
| DELETE | /api/products/:id | Delete product |

---

### Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/users/register | Register user |
| POST | /api/users/login | Login user |
| GET | /api/users | Get all users |
| DELETE | /api/users/:id | Delete user |

---

### Orders

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/orders | Place order |
| GET | /api/orders | Get all orders |
| GET | /api/orders/:id | Get order by ID |
| PUT | /api/orders/:id | Update order |
| DELETE | /api/orders/:id | Delete order |

---

## 📸 Screenshots

- Home Page
- Product Page
- Shopping Cart
- Login Page
- Register Page
- Contact Page
- Admin Dashboard

(Add screenshots after completing the project.)

---

## 🔮 Future Enhancements

- Online Payment Gateway
- Wishlist
- Product Reviews & Ratings
- Email Notifications
- Order Tracking
- Admin Analytics Dashboard
- Product Categories
- Discount Coupons
- Invoice Generation
- JWT Authentication
- Password Encryption using bcrypt
- Image Upload with Multer

---

## 🎯 Learning Outcomes

This project demonstrates:

- Responsive Web Design
- CRUD Operations
- REST API Development
- Express.js Routing
- MongoDB Database Integration
- User Authentication
- Shopping Cart Functionality
- Backend Development
- Full Stack Web Development

---

## 👨‍💻 Author

**Nambu Sree Jaya Krishna Siva Sai Bulli Pavan**

- GitHub: https://github.com/nambupavan
- LinkedIn: https://www.linkedin.com/in/pavan-nambu-95a9b7323

---

## 📄 License

This project is licensed under the **MIT License**.

---

## ⭐ Support

If you found this project useful, please consider giving it a ⭐ on GitHub.

Happy Coding! 🚀
