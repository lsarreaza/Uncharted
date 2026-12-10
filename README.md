# Uncharted

Uncharted is a full-stack travel application that allows users to explore countries around the world and create personalized travel bucket lists. Users can discover information about different countries, save destinations, track their travel status, and maintain personal travel notes.

This application was developed as a CSC 372 final project.

## Live Application

https://uncharted-dcrb.onrender.com/

## Features

- Explore countries and view their flags, capitals, regions, populations, languages, and currencies.
- Search for countries by name.
- Filter countries by geographic region.
- Sign in and log out using GitHub OAuth.
- Save countries to a personal travel bucket list.
- Mark destinations as visited or want to visit.
- Add and update personal travel notes.
- Remove saved destinations.
- View statistics for saved and visited destinations.
- Responsive design for desktop, tablet, and mobile devices.

## Technologies Used

### Frontend
- React
- Vite
- JavaScript
- HTML and CSS

### Backend
- Node.js
- Express.js
- Passport.js
- Express Session
- connect-pg-simple

### Database
- PostgreSQL
- Neon

### External API and Authentication
- Countries.dev API
- GitHub OAuth

### Deployment and Version Control
- Render
- Git
- GitHub

## Project Structure

```
Uncharted/
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   └── passport.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── countryController.js
│   │   └── destinationController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── destinationModel.js
│   │   └── userModel.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── countryRoutes.js
│   │   └── destinationRoutes.js
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   ├── schema.sql
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── CountryCard.jsx
│   │   │   └── DestinationCard.jsx
│   │   ├── pages/
│   │   │   ├── Explore.jsx
│   │   │   └── MyDestinations.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── eslint.config.js
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

The backend follows a routes, controllers, and models structure to separate API endpoints, application logic, and database operations. The frontend uses reusable React components, client-side rendering, and separate CSS files for styling and responsive design.

## Database

Uncharted uses Neon PostgreSQL for persistent data storage. The database consists of three tables:

- **users:** Stores authenticated GitHub user information, including GitHub IDs, usernames, and profile picture URLs.
- **destinations:** Stores saved countries, travel statuses, and personal notes associated with individual users.
- **session:** Stores user authentication sessions.

The application supports full CRUD (Create, Read, Update, and Delete) operations for saved destinations. Authentication middleware ensures that users can only access and manage their own destinations.

## External API

Uncharted uses the Countries.dev API to retrieve country information, including country names, flags, capitals, regions, populations, languages, and currencies.

The Express backend communicates with the external API and provides the retrieved information to the React frontend. Users can explore countries without authentication, but they must sign in to save and manage personal destinations.

## Authentication

Authentication is implemented using GitHub OAuth and Passport.js. Users sign in using their existing GitHub accounts instead of creating separate usernames and passwords for Uncharted.

User information is stored in PostgreSQL, and Express Session maintains authentication across requests. Authentication middleware protects all personal destination endpoints from unauthorized access.

## REST API Endpoints

### Countries

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/countries` | Retrieve all countries |
| GET | `/api/countries/:code` | Retrieve a specific country |

### Destinations

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/destinations` | Retrieve saved destinations |
| POST | `/api/destinations` | Save a new destination |
| PUT | `/api/destinations/:id` | Update a saved destination |
| DELETE | `/api/destinations/:id` | Remove a saved destination |

All destination endpoints require authentication.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/auth/github` | Initiate GitHub login |
| GET | `/api/auth/github/callback` | Process GitHub authentication |
| GET | `/api/auth/me` | Retrieve the authenticated user |
| POST | `/api/auth/logout` | Log out the current user |

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Verify that the backend is running |

## Local Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/lsarreaza/Uncharted.git
cd Uncharted
```

### 2. Install dependencies

Install the backend dependencies:

```bash
cd backend
npm install
```

Install the frontend dependencies:

```bash
cd ../frontend
npm install
```

### 3. Configure the database

Create a Neon PostgreSQL database and execute the SQL statements located in `backend/schema.sql`.

The session table is automatically created by the application when needed.

### 4. Configure environment variables

Create a `.env` file inside the backend directory using `.env.example` as a reference.

```dotenv
PORT=3000
DATABASE_URL=your_neon_connection_string
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
GITHUB_CALLBACK_URL=http://127.0.0.1:3000/api/auth/github/callback
SESSION_SECRET=your_session_secret
FRONTEND_URL=http://127.0.0.1:5173
```

Register a GitHub OAuth application with the corresponding local callback URL and provide its Client ID and Client Secret. Generate a random session secret for authentication.

Environment variables containing private credentials should not be committed to GitHub.

### 5. Start the backend

From the root project directory, run:

```bash
cd backend
npm run dev
```

### 6. Start the frontend

In a separate terminal, from the root project directory, run:

```bash
cd frontend
npm run dev
```

### 7. Open the application

Enter the following URL into your browser:

```
http://127.0.0.1:5173
```

The frontend runs on port 5173, while the backend runs on port 3000. Vite's proxy configuration allows the frontend to communicate with the backend during local development.

## Deployment

Uncharted is deployed on Render as a single web service. The Express backend serves the production React frontend and handles REST API requests, while Neon provides persistent PostgreSQL storage.

### Render Build Command

```bash
npm install --prefix backend && npm install --prefix frontend --include=dev && npm run build --prefix frontend
```

### Render Start Command

```bash
npm start --prefix backend
```

Production environment variables are configured through Render, and GitHub OAuth is configured to support both local development and the deployed application.

## Project Reflection

Developing Uncharted allowed me to apply the concepts learned throughout this course to a complete full-stack web application. Throughout the development process, I gained a better understanding of how the frontend, backend, and database communicate with one another. I also gained practical experience with React, Express, PostgreSQL, REST APIs, and third-party authentication. One of the main challenges I encountered was implementing GitHub OAuth authentication and configuring it to work in both the local development and production environments. Deploying the application to Render also presented challenges involving environment variables, callback URLs, and serving the React frontend through Express. Working through these issues helped me improve my debugging and problem-solving skills. I also learned the importance of maintaining an organized project structure, separating responsibilities and creating reusable components. These practices made the application easier to develop, understand, test, and maintain.This project strengthened my understanding of full-stack web development and gave me experience building and deploying a web application from scratch. For future improvement, I could expand Uncharted by including map features for each country, including more information about each country and adding travel plan features like links or information including available flights or hotels to book.