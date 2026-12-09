import express from 'express';
import dotenv from 'dotenv';

dotenv.config();


const app = express();
const PORT = process.env.PORT || 3000;

//Middleware
app.use(express.json());


//Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ 
    message: 'Uncharted backend is running successfully!', 
    status: 'OK'
    });
});

//Start server
app.listen(PORT,"0.0.0.0" ,() => {
  console.log(`Server is running on port ${PORT}`);
});