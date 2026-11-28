const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const LEADS_FILE = path.join(__dirname, 'leads.json');

// Helper to persist leads locally when MongoDB is not configured
function saveLeadLocally(lead) {
  try {
    let existing = [];
    if (fs.existsSync(LEADS_FILE)) {
      const raw = fs.readFileSync(LEADS_FILE, 'utf8');
      existing = JSON.parse(raw || '[]');
    }
    existing.unshift(lead);
    fs.writeFileSync(LEADS_FILE, JSON.stringify(existing, null, 2), 'utf8');
  } catch (err) {
    console.error('Error saving lead locally:', err.message);
  }
}

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    agency: 'Gritdigitalagancy.',
    timestamp: new Date().toISOString(),
  });
});

// Contact / Free Consultation Submission Endpoint
app.post('/api/contact', (req, res) => {
  const { fullName, email, phone, service, budget, details } = req.body || {};

  if (!fullName || !email || !phone || !details) {
    return res.status(400).json({
      success: false,
      message: 'Please provide Full Name, Email, Phone/WhatsApp, and Project Details.',
    });
  }

  const newLead = {
    id: `lead_${Date.now()}`,
    fullName: String(fullName).trim(),
    email: String(email).trim(),
    phone: String(phone).trim(),
    service: service || 'Website Development',
    budget: budget || 'Not specified',
    details: String(details).trim(),
    createdAt: new Date().toISOString(),
  };

  saveLeadLocally(newLead);

  return res.status(201).json({
    success: true,
    message: 'Your consultation request has been received. We usually respond within 24 hours.',
    lead: newLead,
  });
});

// List Submitted Consultation Leads
app.get('/api/leads', (req, res) => {
  try {
    if (!fs.existsSync(LEADS_FILE)) {
      return res.json({ leads: [] });
    }
    const leads = JSON.parse(fs.readFileSync(LEADS_FILE, 'utf8') || '[]');
    return res.json({ leads });
  } catch {
    return res.json({ leads: [] });
  }
});

app.listen(PORT, () => {
  console.log(`Gritdigitalagancy. Backend API running on http://localhost:${PORT}`);
});
