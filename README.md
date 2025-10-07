# ecommerce

This project is a simple full-stack eCommerce web application that demonstrates how to integrate a React frontend with a Node.js and Express backend connected to a cloud MongoDB database. The goal of this project is to enhance my skills as a software engineer by building a functional, database-driven application that simulates an online store experience.

The software allows users to view a list of products retrieved dynamically from a cloud database. Each product includes basic information such as name, image, price, and description. The backend provides RESTful API routes to fetch products, while the frontend displays them in a clean and responsive user interface built with React.

The purpose of this software is to deepen my understanding of full-stack development — focusing on connecting a modern frontend with a cloud-hosted NoSQL database through a REST API.  

[Software Demo Video]()

---

# Cloud Database

This project uses **MongoDB Atlas** as the cloud database service. MongoDB Atlas provides a fully managed cloud environment where data can be stored, accessed, and managed remotely.

### Database Structure:
- **Database name:** `ecommerce`
- **Collection:** `products`
- **Schema fields:**
  - `_id`: Unique identifier (ObjectId)
  - `name`: String – Product name
  - `image`: String – URL to the product image
  - `price`: Number – Product price
  - `description`: String – Product description
  - `category`: String – Product category

The backend connects to MongoDB Atlas using the official `mongoose` library and retrieves all products through a simple API endpoint (`/api/products`).

---

# Development Environment

- **Frontend:** React (Vite)  
- **Backend:** Node.js + Express  
- **Database:** MongoDB Atlas (Cloud Database)  
- **Version Control:** Git + GitHub  
- **Runtime Environment:** Node.js v20+  

### Programming Languages and Libraries:
- **JavaScript (ES6+)**
- **React** – For building the user interface  
- **Express.js** – For handling API routes  
- **Mongoose** – For connecting and querying MongoDB  
- **Cors** – To enable cross-origin requests  
- **Dotenv** – For managing environment variables  

---

# Useful Websites

- [MongoDB Atlas Documentation](https://www.mongodb.com/docs/atlas/)
- [React Documentation](https://react.dev/)
- [Express.js Guide](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/docs/)
- [Vite Documentation](https://vitejs.dev/)

