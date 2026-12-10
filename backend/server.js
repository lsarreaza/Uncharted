import express from 'express';
import pool from './config/db.js';
import 'dotenv/config';
import destinationRoutes from './routes/destinationRoutes.js';
import countryRoutes from './routes/countryRoutes.js';
import session from 'express-session';
import connectPgSimple from 'connect-pg-simple';
import passport from './config/passport.js';
import authRoutes from './routes/authRoutes.js';


const app = express();
const PORT = process.env.PORT || 3000;

// Session store configuration
const PgSession = connectPgSimple(session);

if (process.env.NODE_ENV === 'production') {
    app.set('trust proxy', 1);
}

// Middleware
app.use(express.json());

// Session configuration
app.use(session({
    store: new PgSession({
        pool: pool,
        createTableIfMissing: true
    }),
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 24 * 60 * 60 * 1000
    }
}));

// Passport middleware
app.use(passport.initialize());
app.use(passport.session());

// //Middleware
// app.use(express.json());

//Destination routes
app.use('/api/destinations', destinationRoutes);

//Country routes
app.use('/api/countries', countryRoutes);

//Authentication routes
app.use('/api/auth', authRoutes);

//Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ 
    message: 'Uncharted API is running', 
    status: 'OK'
    });
});

//Database connection test endpoint
app.get('/api/db-test', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.status(200).json({
      message: 'Database connection successful',
      timestamp: result.rows[0].now,
    });
  } catch (error) {
    console.error('Database connection error:', error.message);
    res.status(500).json({
      message: 'Database connection error',
      error: error.message,
    });
  }
});

//Start server
app.listen(PORT,"0.0.0.0" ,() => {
  console.log(`Server is running on port ${PORT}`);
});