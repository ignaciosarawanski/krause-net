# 💻 Krause Net

## About

### 📝 Description
A web application that manages the loaning of notebooks to students, built with a Vue.js frontend, Express.js backend, and PostgreSQL for database management. The system allows students to request, borrow, and return notebooks.

### 📢 Project Status

In development - Might contain errors and frequent changes.

### ⚒️ Technologies

- [Vite](https://vite.dev) + [Vue](https://vuejs.org/)
- [Bootstrap 5](https://getbootstrap.com)
- [Express.js](https://expressjs.com/)
- [Supabase](https://supabase.com/)

---

## 📦 Setup

### 📋 Prerequisites

- Node.js (latest recommended)
- npm (latest recommended)
- Git

### ⚙️ Setup  Instructions

1. Clone the repository:

```bash
git clone https://github.com/ignaciosarawanski/krause-net.git
cd krause-net
```

2. Set up the server (backend):

```bash
# from krause-net folder
cd server
cp .env.example .env # copy .env.example to .env and edit variables
npm install # install server dependencies
```

3. Set up the client (frontend):

```bash
# from krause-net folder
cd client
npm install # install client dependencies
```

---

## 🚀 Use

### Server

To start backend server (runs typically in the 3000 port):

```bash
# from server folder
npm run dev
```

### Client

To start frontend client (runs typically in the 5173 port):

```bash
# from client folder
npm run dev
```

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.