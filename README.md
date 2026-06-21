# AI & Robotics Summer Workshop — Landing Page

A simple, responsive landing page for an online AI & Robotics workshop for kids
(ages 8–14). Built with **React + Vite + Tailwind CSS** on the frontend and a
small **Express.js** backend for handling registration enquiries.

## Project structure

```
workshop-landing/
├── frontend/        # React + Vite + Tailwind app
│   └── src/
│       ├── components/   # Navbar, Hero, WorkshopDetails, LearningOutcomes, FAQ, RegistrationForm, Footer
│       ├── App.jsx
│       ├── main.jsx
│       └── index.css
└── backend/         # Express server with the /api/enquiry endpoint
    └── server.js
```

## How to run

You need [Node.js](https://nodejs.org/) installed (v18 or newer).

### 1. Start the backend

```bash
cd backend
npm install
npm start
```

The backend runs on `http://localhost:5000`.

### 2. Start the frontend (in a second terminal)

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173`.

During development, Vite forwards any request starting with `/api` to the
backend (see `frontend/vite.config.js`), so the registration form works
without any CORS setup.

## The API

### POST /api/enquiry

Accepts a JSON body with `name`, `email`, and `phone`.

Example request:

```json
{
  "name": "Aman Kumar",
  "email": "aman@example.com",
  "phone": "9876543210"
}
```

Success response:

```json
{ "success": true, "message": "Registration successful" }
```

If any field is missing it returns a `400` with:

```json
{ "success": false, "message": "All fields are required." }
```

## Form validation (frontend)

The registration form checks that:

- all fields are filled in,
- the email is in a valid format,
- the phone number contains exactly 10 digits.

On a successful submit, a small success message is shown below the form.

## Optional: MongoDB

The backend currently just logs each enquiry to the console to keep things
simple. To store enquiries, you could add MongoDB with Mongoose:

1. `npm install mongoose` inside `backend/`.
2. Connect to your database and save the `{ name, email, phone }` object
   inside the `/api/enquiry` handler before sending the response.
```
