const express = require('express');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');
const xlsx = require('xlsx');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const EXCEL_FILE = 'enquiries.xlsx';
const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret';

app.use(cors());
app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, '.')));

// Helper to save enquiry to Excel
const saveEnquiryToExcel = (data) => {
    let workbook;
    let worksheet;
    const timestamp = new Date().toLocaleString();
    const entry = { ...data, 'Date & Time': timestamp };

    if (fs.existsSync(EXCEL_FILE)) {
        workbook = xlsx.readFile(EXCEL_FILE);
        const sheetName = workbook.SheetNames[0];
        worksheet = workbook.Sheets[sheetName];
        const existingData = xlsx.utils.sheet_to_json(worksheet);
        existingData.push(entry);
        const newWorksheet = xlsx.utils.json_to_sheet(existingData);
        workbook.Sheets[sheetName] = newWorksheet;
    } else {
        workbook = xlsx.utils.book_new();
        worksheet = xlsx.utils.json_to_sheet([entry]);
        xlsx.utils.book_append_sheet(workbook, worksheet, 'Enquiries');
    }
    xlsx.writeFile(workbook, EXCEL_FILE);
};

// API: Save Enquiry
app.post('/api/enquiries', (req, res) => {
    try {
        console.log('Received Enquiry:', req.body);
        saveEnquiryToExcel(req.body);
        res.status(201).json({ success: true, message: 'Enquiry saved successfully' });
    } catch (error) {
        console.error('Error saving enquiry:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
});

// API: Login
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    if (username === process.env.ADMIN_USERNAME && password === process.env.ADMIN_PASSWORD) {
        const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '1h' });
        res.cookie('admin_token', token, { httpOnly: true, maxAge: 3600000 });
        return res.json({ success: true, message: 'Login successful' });
    }
    res.status(401).json({ success: false, message: 'Invalid credentials' });
});

// Middleware: Authenticate Admin
const authenticate = (req, res, next) => {
    const token = req.cookies.admin_token;
    if (!token) return res.status(401).json({ success: false, message: 'Unauthorized' });

    try {
        jwt.verify(token, JWT_SECRET);
        next();
    } catch (err) {
        res.status(401).json({ success: false, message: 'Invalid token' });
    }
};

// API: Download Enquiries
app.get('/api/admin/enquiries/download', authenticate, (req, res) => {
    if (fs.existsSync(EXCEL_FILE)) {
        res.download(EXCEL_FILE);
    } else {
        res.status(404).json({ success: false, message: 'No enquiries found' });
    }
});

// API: Check Auth Status
app.get('/api/admin/check-auth', authenticate, (req, res) => {
    res.json({ success: true });
});

// API: Logout
app.post('/api/logout', (req, res) => {
    res.clearCookie('admin_token');
    res.json({ success: true });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
