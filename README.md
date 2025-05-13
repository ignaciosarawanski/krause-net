# 💻 Krause Net

A web application that manages the loaning of notebooks to students, built with a Vue.js frontend, Express.js backend, and PostgreSQL for database management. The system allows students to request, borrow, and return notebooks.

## 🚀 Setup Instructions

1. Clone the repo

```bash
git clone https://github.com/ignaciosarawanski/krause-net
cd your-project
```

2. Set up the server

```bash
cd server
cp .env.example .env

npm install
npm run dev
```

3. Set up the client

```bash
cd client
npm install
npm run serve
```

## 📁 Project Structure

```
krause-net/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── router/
│   │   ├── views/
│   │   └── main.js
│   └── package.json
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   └── app.js
│   ├── .env
│   ├── package.json
│   └── server.js
├── .gitignore
├── CHANGELOG.md
├── LICENSE
└── README.md
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.