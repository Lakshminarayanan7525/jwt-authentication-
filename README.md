JWT Authentication System

This project is a full-stack application featuring **JWT (JSON Web Token) Authentication**. It leverages a **Spring Boot** backend for secure API services and a **React** frontend styled with **Tailwind CSS** and powered by **Axios** for API communication.

## 🚀 Tech Stack

* **Backend:** Java, Spring Boot, Spring Security, Spring Data JPA, JWT
* **Frontend:** React
* **Database:** MySQL 
* **Build Tools:** Maven, NPM

## 📋 Features

* **Secure Authentication:** JWT-based login and registration.
* **API Integration:** Efficient communication between frontend and backend using **Axios**.
* **Modern UI:** Responsive.
* **Protected Routes:** Frontend route guards to restrict access to authenticated users.

## 🛠 Prerequisites

Ensure you have the following installed:

* [JDK 17 or higher](https://adoptium.net/)
* [Node.js (LTS version)](https://nodejs.org/)
* [Maven](https://maven.apache.org/)

## ⚙️ How to Run

### 1. Backend (Spring Boot)

1. Navigate to the `jwtauth` directory:
```bash
cd jwtauth

```
2. Configure your database settings in `src/main/resources/application.properties`.
3. Run the application:
```bash
./mvnw spring-boot:run

```
*(The API will be available at `http://localhost:8080`)*

### 2. Frontend (React)

1. Navigate to the `jwt-frontend` directory:
```bash
cd ../jwt-frontend

```

2. Install dependencies:
```bash
npm install

```

3. Start the development server:
```bash
npm start

```

*(The app will be available at `http://localhost:5173`)*

## 🔐 Authentication Flow

1. **Login:** User credentials are sent via **Axios** to the `/api/auth/signin` endpoint.
2. **Token Handling:** The JWT returned by the server is stored securely on the client side.
3. **Axios Interceptors:** An **Axios** request interceptor is configured to automatically attach the `Authorization: Bearer <token>` header to all outgoing API requests.

---

*Created by Lakshmi Narayanan S A*

