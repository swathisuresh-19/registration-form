# 📝 registration-form

A simple full-stack User Registration & Management System built using **Node.js + Express** for the backend and **HTML, CSS, JavaScript** for the frontend.

Users can **add, view, update, and delete** records (full CRUD) using a clean UI and REST API.

---

## 🚀 Features

### ✔ User Registration  
Submit user details through `index.html`.  
The data is sent to the backend using a POST request.

### ✔ User Listing  
`user.html` displays all registered users in a dynamic table using GET `/users`.

### ✔ Update Users  
Edit any user record using a modal popup.  
Updates are sent through PUT `/users/:id`.

### ✔ Delete Users  
Remove a user instantly through DELETE `/users/:id`.

### ✔ In-Memory Database  
Current setup uses a **JavaScript array inside `server.js`** for storing user data (no external DB).

---

## 🛠️ Technology Stack

### **Backend**
- Node.js  
- Express.js  
- CORS  
- UUID (Unique ID generation)

### **Frontend**
- HTML  
- CSS  
- JavaScript (Vanilla JS)  
- Fetch API  


## 📂 Project Structure
register-form/
├── backend/
│ ├── server.js # Express.js backend with CRUD APIs
│ ├── package.json # Node.js dependencies
│ ├── firebaseConfigure.js # (Not used currently)
│ ├── serviceAccountKey.json # Firebase key placeholder
│ └── node_modules/
│
├── index.html # User registration page
├── user.html # User listing & management page
└── script.js # Frontend logic (CRUD via Fetch API)
1. Install npm
   npm install
2.Run backend
   node server.js

