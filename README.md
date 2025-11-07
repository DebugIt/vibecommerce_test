# 🛒 Mock E-Commerce Cart

A simple **full-stack shopping cart application** built using **React**, **Node.js**, **Express**, and **MongoDB**.  
This project demonstrates basic e-commerce functionality including adding/removing items from a cart, updating quantities, and performing a mock checkout.  
It’s designed for assignment/demo purposes and runs entirely on your local machine.

---

## 📁 Project Structure

/backend → Express + MongoDB API (cart logic, checkout, routes)
/frontend → React app (product list, cart, checkout UI)


---

## 🚀 Setup Instructions

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/your-username/mock-ecom-cart.git
cd mock-ecom-cart


2️⃣ Setup Backend
cd backend
npm install

Create a .env file inside /backend:
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/ecomcart

Run the backend:
npm run dev


Server runs on http://localhost:5000

3️⃣ Setup Frontend
cd ../frontend
npm install

Create a .env file inside /frontend:
REACT_APP_BASE_URL=http://localhost:5000/api

Run the frontend:
npm start


App runs on http://localhost:3000

🧾 API Endpoints
Method	Endpoint	Description
GET	/api/cart	Fetch all cart items
POST	/api/cart/add	Add product to cart
DELETE	/api/cart/remove/:id	Remove item from cart
POST	/api/checkout	Checkout and return mock receipt (total + timestamp)

💻 Screenshots
🏷️ Product List Page
Displays available products with “Add to Cart” buttons.
![alt text](image.png)

🛒 Cart Page
Shows all added items, quantity controls, and total price.
![alt text](image-1.png)

💳 Checkout Modal
User enters name & email → gets a mock receipt.
![alt text](image-2.png)

🎥 Demo Video
📺 Watch Demo on Loom
https://www.loom.com/share/0accd10872a84d5eabb5e9c38ad6d3d1

🧠 Explanation
The frontend is built using React + Tailwind CSS for a clean and responsive UI.

The backend uses Node.js + Express to handle REST API requests.

The MongoDB database stores cart items and product info (mock data for demo).

Checkout is mocked, returns a dynamic receipt object:

🧑‍💻 Tech Stack
Frontend: React, Tailwind CSS, Axios

Backend: Node.js, Express

Database: MongoDB, Mongoose

Environment: Local setup via .env files