# 🗨️ Real-Time Chat App

A full-stack real-time chat application built using **Socket.io** and the **MERN stack**.  
Users can sign up, log in, and exchange instant messages instantly.  
Designed with a modern UI using **Tailwind CSS** and smooth feedback using **React Hot Toast**.

---

## 🚀 Features

- 🔐 **User Authentication** (Register & Login)  
- 💬 **Real-Time Messaging** using Socket.io  
- 👥 **Online/Offline User Status**  
- 📥 **Persistent Chats** stored in MongoDB  
- ⚡ **Fast and responsive UI**  
- 🌙 **Modern Tailwind CSS design**  
- 🔔 **Toast notifications** for success & errors  
- 🗄️ **REST API backend** with Express & MongoDB  

---

## 🛠️ Tech Stack

### **Frontend**
- React.js  
- Tailwind CSS  
- React Hot Toast  
- Axios  
- Socket.io Client  

### **Backend**
- Node.js  
- Express.js  
- MongoDB / Mongoose  
- Socket.io Server  

---

## 📦 Installation & Setup

### **1. Clone the repository**

git clone https://github.com/mehak-World/MERN-ChatApp.git

cd server
npm install

cd client
npm install

## Set up environment variables .env
- In Client
  
VITE_BACKEND_URL 

- In Server folder

PORT

DB_CONN_STR

JWT_SECRET

## Start the app
For Backend - node/nodemon app.js

For frontend - npm run dev

## How Real-Time Messaging Works

When a user logs in, the frontend connects to the Socket.io server.

Each user receives a unique socket ID.

When a message is sent:

The client emits it to the server

The server broadcasts it instantly to the receiver

The message is saved in MongoDB for persistence

This ensures instant, real-time chat without refreshing the page.

