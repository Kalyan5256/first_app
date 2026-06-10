const dotenv = require('dotenv');
dotenv.config(); // Must be FIRST before anything else

const express = require('express');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');

connectDB();
const app = express();
  

  
// ─── Built-in Middleware ─── 
app.use(express.json());         // Parse incoming JSON request bodies 
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded data 
  
// ─── Routes ─── 
app.use('/api/auth', authRoutes);    // Authentication routes (register, login) 
app.use('/api/user', userRoutes);    // Protected user routes (profile, admin) 
  
// ─── Default Route ─── 
app.get('/', (req, res) => { 
    res.json({ message: 'JWT Auth API is running' }); 
}); 
  
// ─── 404 Handler ─── 
app.use((req, res) => { 
    res.status(404).json({ message: 'Route not found' }); 
}); 
  
// ─── Start Server ─── 
const PORT = process.env.PORT || 3000; 
app.listen(PORT, () => { 
    console.log(`Server running on http://localhost:${PORT}`); 
});