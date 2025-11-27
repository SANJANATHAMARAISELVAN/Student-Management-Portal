Student Management System (MERN Stack + Vite + Tailwind)

A full-stack Student Management System to manage student records. Built with React (Vite) for the frontend and Node.js + Express for the backend, using MongoDB for data storage. Styled with Tailwind CSS for a modern, responsive UI.

Features

Add new students – Add student records including name, address, grade, and class.

Edit student details – Update existing student information.

Delete students – Remove student records.

Search students – Search by student name.

Filter students – Filter records by grade or class.

Responsive UI – Fully responsive and mobile-friendly design.

API calls with Axios – Efficient handling of backend requests.

Demo

⚠️ Local Demo URLs – These URLs work when running the app locally.

Frontend: http://localhost:5173

Backend: http://localhost:8090

Technologies Used
Frontend

React (Vite)

Tailwind CSS

Axios

Backend

Node.js

Express

MongoDB

dotenv

Installation
1. Clone the repository
git clone https://github.com/yourusername/student-management-system.git
cd student-management-system

2. Backend Setup
cd server
npm install


Create a .env file and add your MongoDB URI:

MONGO_URI=your_mongodb_connection_string
PORT=8090


Start the backend server:

npm run dev

3. Frontend Setup
cd ../client
npm install


Start the frontend:

npm run dev


Open http://localhost:5174
 in your browser.

Folder Structure
student-management-system/
│
├─ client/        # React frontend
├─ server/        # Node.js + Express backend
├─ README.md

Usage

Open the frontend in the browser.

Add, edit, delete, search, or filter student records.

All changes are saved in the MongoDB database.

Contributing

Contributions are welcome! Please open an issue or submit a pull request.

License

This project is MIT Licensed.
