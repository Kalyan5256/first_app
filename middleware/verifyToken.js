const jwt = require('jsonwebtoken'); 
  
const verifyToken = (req, res, next) => { 
    // Read the Authorization header 
    const authHeader = req.headers['authorization']; 
  
    // Check if the header exists 
    if (!authHeader) { 
        return res.status(403).json({ message: 'Access denied. No token provided.' }); 
    } 
  
    // Token format is: "Bearer <token>" 
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : authHeader; 
  
    // Verify the token using the secret key 
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => { 
        if (err) { 
            return res.status(401).json({ message: 'Invalid or expired token.' 
}); 
        } 
  
        // Attach decoded user data to req.user for use in route handlers 
        req.user = decoded; 
        next(); 
    }); 
}; 
 
 
  
module.exports = verifyToken;