

# Migrant88 Server

The backend server for the **Migrant88** platform, a dedicated initiative focused on supporting and providing resources for migrant workers. This server handles data management, authentication, and API services for the Migrant88 ecosystem.

## 🚀 Features

* **RESTful API:** Clean and modular API architecture.
* **Data Management:** Integration with MongoDB for storing user and resource data.
* **Authentication:** Secure user handling (likely using JWT/Firebase).
* **CORS Enabled:** Configured for seamless interaction with the Migrant88 frontend.
* **Environment Driven:** Secure configuration using environment variables.

## 🛠️ Tech Stack

* **Node.js**: JavaScript runtime environment.
* **Express.js**: Fast, unopinionated, minimalist web framework.
* **MongoDB**: NoSQL database for flexible data storage.
* **Dotenv**: For managing environment variables.
* **Cors**: Middleware to enable Cross-Origin Resource Sharing.

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

* [Node.js](https://nodejs.org/) (v14 or higher recommended)
* [NPM](https://www.npmjs.com/)
* [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account or local MongoDB instance.

## ⚙️ Installation & Setup

1. **Clone the repository:**
```bash
git clone https://github.com/MonzurAlam-Git/Migrant88-Server.git
cd Migrant88-Server

```


2. **Install dependencies:**
```bash
npm install

```


3. **Environment Configuration:**
Create a `.env` file in the root directory and add your credentials:
```env
PORT=5000
DB_USER=your_mongodb_username
DB_PASS=your_mongodb_password
ACCESS_TOKEN_SECRET=your_jwt_secret

```


4. **Run the server:**
```bash
# Start in production mode
npm start

# Start in development mode (with nodemon)
npm run dev

```



## 🛣️ API Endpoints (Planned/Current)

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Server status check |
| `GET` | `/services` | Retrieve list of available services |
| `POST` | `/users` | Register a new migrant user |
| `GET` | `/blogs` | Get updates and information articles |

## 🤝 Contributing

Contributions are welcome! If you'd like to improve the Migrant88 Server:

1. Fork the Project.
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`).
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the Branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

**Author:** [Monzur Alam](https://www.google.com/search?q=https://github.com/MonzurAlam-Git)

**Project Link:** [https://github.com/MonzurAlam-Git/Migrant88-Server](https://github.com/MonzurAlam-Git/Migrant88-Server)
