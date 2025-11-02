# 🕌 Halalify Frontend

Halalify is a multi-vendor halal marketplace built with **React + Vite**, allowing verified halal vendors to sell certified products online.  
This frontend connects to the **Halalify Spring Boot backend** via REST APIs.

---

## 🚀 Features
- Vendor & Customer dashboards
- Product listing and management
- Vendor verification and halal certification upload
- JWT-based authentication
- Responsive UI (Tailwind CSS)
- API integration with Spring Boot backend

---

## 🧩 Tech Stack
| Layer | Technology |
|--------|-------------|
| Framework | React 18 (Vite) |
| State Management | Redux Toolkit (or Context API) |
| Styling | Tailwind CSS / CSS Modules |
| HTTP Client | Axios |
| Routing | React Router DOM v6 |
| Build Tool | Vite |
| Node Version | 18+ (recommended) |

---

## ⚙️ Prerequisites
Make sure you have the following installed:
- **Node.js** ≥ 18.x
- **npm** or **yarn**
- Backend service running (Spring Boot API)

---

## 🛠️ Installation

### 1️⃣ Clone the repository
```bash
git clone https://github.com/yourusername/halalify-frontend.git
cd halalify-frontend
```

### 2️⃣ Install dependencies
npm install

### 3️⃣ Create .env file
VITE_API_BASE_URL=http://localhost:8080/api
VITE_APP_NAME=Halalify

### 🧠 Project Structure
halalify-frontend/
├── src/
│   ├── api/
│   │   └── api.js               # Axios instance
│   ├── components/
│   │   ├── Nav.jsx
│   │   └── ProductCard.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Product.jsx
│   │   └── VendorDashboard.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── package.json
├── vite.config.js
└── README.md


## To start Project locally
set PATH=%PATH%;C:\Program Files\nodejs\
