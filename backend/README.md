# backend
Instructions:
1. cd backend
2. create a `.env` file and set `MONGODB_URI` to your MongoDB connection string (or replace directly in server.js).
3. run `npm install`
4. run `npm run dev` (requires nodemon) or `npm start`
API endpoints:
- POST /api/students  -> create student (JSON body)
- GET  /api/students  -> list students
