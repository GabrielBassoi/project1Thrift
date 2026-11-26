# Thrift Happens

A thrift-shop web app with a React/Vite frontend, an Express API, and MongoDB storage.

## Requirements

- Node.js and npm
- MongoDB running locally, or a MongoDB Atlas cluster
- MongoDB Database Tools (`mongoimport`) to seed the catalogue

## Configure MongoDB

1. From the repository root, copy the example environment file into `backend` folder
2. Edit `backend\.env` and set `MONGO_URI` to your MongoDB connection string.

   For Atlas, replace the username, password, and cluster host in the example URI with your own values. URL-encode special characters in the password. Keep `backend\.env` private; it is ignored by Git.

The backend connects to the `clothesItems` collection in the database named in the URI.

## Seed the original product catalogue

The original 50 products are in [`frontend/src/data/data.json`](frontend/src/data/data.json). Using MongoDB Compass, import the `data.json` file into the MongoDB. 

## Install dependencies

Install the backend and frontend dependencies in separate terminals from the repository root:

```powershell
cd ./backend
npm install
```

```powershell
cd ./frontend
npm install
```

## Start the application

Start the backend in one terminal:

```powershell
cd ./backend
npm run dev
```

The API listens on `http://localhost:3000`.

Start the frontend in another terminal:

```powershell
cd ./frontend
npm run dev
```

Open the Vite URL printed in the frontend terminal (normally `http://localhost:5173`). The frontend requests product data from the backend at `http://localhost:3000/data`.
