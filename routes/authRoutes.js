const express = require('express'); 
const router = express.Router(); 
const User = require('../models/User'); 
const jwt = require('jsonwebtoken'); 
  
// Helper function to generate a JWT token 
const generateToken = (user) => { 
    return jwt.sign( 
        { id: user._id, email: user.email, role: user.role }, 
        process.env.JWT_SECRET, 
        { expiresIn: process.env.JWT_EXPIRES_IN || '1h' } 
    ); 
}; 
  
// ─── POST /api/auth/register ─── 
// Register a new user 
router.post('/register', async (req, res) => { 
    try { 
        const { name, email, password, role } = req.body; 
  
        // Check if user already exists 
        const existingUser = await User.findOne({ email }); 
        if (existingUser) { 
            return res.status(400).json({ message: 'Email already registered.' 
}); 
        } 
  
        // Create and save new user (password is hashed in the model) 
        const user = await User.create({ name, email, password, role }); 
  
        // Generate token for immediate login after registration 
        const token = generateToken(user); 
  
        res.status(201).json({ 
            message: 'User registered successfully', 
            token, 
            user: { id: user._id, name: user.name, email: user.email, role: 
user.role } 
        }); 
  
    } catch (error) { 
        res.status(500).json({ message: 'Server error', error: error.message 
}); 
    } 
}); 
  
// ─── POST /api/auth/login ─── 
// Login and get JWT token 
router.post('/login', async (req, res) => { 
    try { 
        const { email, password } = req.body; 
  
        // Find user by email 
        const user = await User.findOne({ email }); 
 
 
        if (!user) { 
            return res.status(401).json({ message: 'Invalid email or password.' 
}); 
        } 
  
        // Compare entered password with hashed password in DB 
        const isMatch = await user.comparePassword(password); 
        if (!isMatch) { 
            return res.status(401).json({ message: 'Invalid email or password.' 
}); 
        } 
  
        // Generate JWT token 
        const token = generateToken(user); 
  
        res.status(200).json({ 
            message: 'Login successful', 
            token, 
            user: { id: user._id, name: user.name, email: user.email, role: 
user.role } 
        }); 
  
    } catch (error) { 
        res.status(500).json({ message: 'Server error', error: error.message 
}); 
    } 
}); 
  
module.exports = router; 