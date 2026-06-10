const express = require('express'); 
const router = express.Router(); 
const verifyToken = require('../middleware/verifyToken'); 
const User = require('../models/User'); 
  
// Middleware to check if user has admin role 
const isAdmin = (req, res, next) => { 
    if (req.user && req.user.role === 'admin') { 
        next(); 
    } else { 
        res.status(403).json({ message: 'Access denied. Admins only.' }); 
    } 
}; 
  
// ─── GET /api/user/profile ─── 
// Any authenticated user can access their own profile 
router.get('/profile', verifyToken, async (req, res) => { 
    try { 
        // req.user contains the decoded JWT payload (set by verifyToken middleware) 
        const user = await User.findById(req.user.id).select('-password'); 
  
        if (!user) { 
            return res.status(404).json({ message: 'User not found.' }); 
        } 
  
 
 
        res.status(200).json({ 
            message: 'Profile fetched successfully', 
            user 
        }); 
  
    } catch (error) { 
        res.status(500).json({ message: 'Server error', error: error.message 
}); 
    } 
}); 
  
// ─── GET /api/user/admin ─── 
// Only admin users can access this route 
router.get('/admin', verifyToken, isAdmin, async (req, res) => { 
    try { 
        // Fetch all users from the database (admin only action) 
        const users = await User.find().select('-password'); 
  
        res.status(200).json({ 
            message: 'Admin dashboard — all users', 
            count: users.length, 
            users 
        }); 
  
    } catch (error) { 
        res.status(500).json({ message: 'Server error', error: error.message 
}); 
    } 
}); 
  
// ─── DELETE /api/user/delete/:id ─── 
// Only admin can delete a user 
router.delete('/delete/:id', verifyToken, isAdmin, async (req, res) => { 
    try { 
        const user = await User.findByIdAndDelete(req.params.id); 
  
        if (!user) { 
            return res.status(404).json({ message: 'User not found.' }); 
        } 
  
        res.status(200).json({ message: 'User deleted successfully.' }); 
  
    } catch (error) { 
        res.status(500).json({ message: 'Server error', error: error.message 
}); 
    } 
}); 
  
module.exports = router;