import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

// Define __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static frontend files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Phase 1: Foundational API Route for Products
app.get('/api/products', (req, res) => {
    // In the future, this will connect to the PostgreSQL database.
    // For now, we return a success message indicating the endpoint is ready.
    res.json({
        success: true,
        message: 'Product API endpoint is ready to be connected to PostgreSQL.',
        data: [] 
    });
});

// Phase 2: Security & User Authentication (Login Endpoint)
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;

    // Simulated Authentication Logic
    // In production, this would query PostgreSQL and compare password hashes using bcrypt
    if (!username || !password) {
        return res.status(400).json({ success: false, message: 'Username and password are required.' });
    }

    if (username === 'admin' && password === 'admin123') {
        // Generate a simulated token (in production, use jsonwebtoken)
        const mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mockToken12345';
        
        return res.json({
            success: true,
            message: 'Login successful!',
            token: mockToken,
            user: {
                id: 1,
                username: 'admin',
                role: 'admin'
            }
        });
    } else {
        return res.status(401).json({ success: false, message: 'Invalid username or password.' });
    }
});
// Fallback route for SPA if needed (currently serving static index.html)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start the server
app.listen(PORT, () => {
    console.log(`EcoFind Backend Server is running on http://localhost:${PORT}`);
    console.log(`Serving frontend from: ${path.join(__dirname, 'public')}`);
});
