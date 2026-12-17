# Expense Tracker: REST API

Backend for a MEAN-stack expense manager. It lets users sign up, log in, and record and manage their expenses and income. The Angular frontend is in [ExpenseTrackerFront](https://github.com/Youssef-Mina/ExpenseTrackerFront).

## Features

- User registration and login with **JWT** authentication and **bcrypt** password hashing (`bcryptjs`, `jsonwebtoken`)
- Expense routes require a `Bearer` token (`protectRoutes` middleware, 401 otherwise)
- Full CRUD for expenses and income, split into separate route modules (`expenses`, `incomes`, `users`)
- Input validation with `validator` (for example email format)
- Profile photo upload on sign-up with `multer` (image files only)
- MongoDB data models with Mongoose, kept in `models/`

## Tech stack

Node.js, Express 5, MongoDB with Mongoose 8, JSON Web Tokens, bcryptjs, multer, validator, CORS, dotenv.

## Project structure

```
config/        database connection
controllers/   request handling logic
middleware/    file upload and upload error handling
models/        Mongoose schemas (user, expense, income)
routes/        expenses, income and user routes
uploads/       uploaded profile photos
server.js      app entry point
```

## API routes

| Prefix | Purpose |
| --- | --- |
| `/users` | Sign up and log in |
| `/expenses` | Create, read, update and delete expenses (token required) |
| `/incomes` | Create, read, update and delete income |

## Run it locally

1. Clone and install:
   ```bash
   git clone https://github.com/Youssef-Mina/ExpenseTrackerBack.git
   cd ExpenseTrackerBack
   npm install
   ```
2. Create a `.env` file with your own values. **Never commit it.**
   ```
   MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/
   DBNAME=<database name>
   JWT_SECRET=<a long random string>
   JWT_EXPIRES_IN=7d
   PORT=3000
   ```
3. Start the server (uses nodemon):
   ```bash
   npm start
   ```

The frontend expects the API at `http://localhost:3000`, and CORS allows only `http://localhost:4200`.

## Security notes

- Secrets are read from environment variables (`.env` is listed in `.gitignore`). Use your own values and never commit them.
- Passwords are stored only as bcrypt hashes (cost factor 10).
- Protected routes verify the JWT on every request.
- Uploads are limited to image MIME types.

## Author

Youssef Mina, [GitHub](https://github.com/Youssef-Mina), [LinkedIn](https://linkedin.com/in/youssef-mina)
