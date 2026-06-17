# QA Test Data Generator

A comprehensive, free, and open-source web application for generating realistic test data for software testing purposes. Designed for QA Engineers, Test Engineers, SDETs, Developers, and Product Teams.

## 🎯 Purpose

Generate realistic, structured, and customizable test data for software testing purposes. A one-stop solution for all testing assets needed during:
- Manual Testing
- Automation Testing
- API Testing
- Performance Testing
- Security Testing
- UAT

## ✨ Features

### 15+ Data Generators

| Category | Description |
|----------|-------------|
| **Text Data** | Lorem ipsum, random paragraphs, sentences, words, usernames, emails, passwords, URLs, hashtags, comments, reviews, blog content |
| **Personal Information** | Names, DOB, gender, marital status, nationality (12+ countries) |
| **Contact Information** | Phone numbers, emails, social media handles (country-specific formats) |
| **Address Generator** | Full addresses for USA, UK, India, Canada, Australia, Germany, Singapore, UAE |
| **Financial Data** | Credit cards (Visa, Mastercard, Amex, RuPay), bank accounts, UPI IDs |
| **Government IDs** | PAN, Aadhaar, Passport, Driving License, Voter ID, GSTIN |
| **Company Data** | Employee IDs, departments, designations, salary ranges |
| **File Generator** | TXT, CSV, JSON, XML, YAML, SQL, LOG, PDF, DOCX, XLSX |
| **Image Generator** | QR codes, barcodes, placeholders, avatars (PNG, SVG, etc.) |
| **Audio Files** | MP3, WAV metadata, test tones, silent audio |
| **Video Files** | MP4, AVI, MOV metadata, specifications |
| **API Payloads** | JSON, XML, GraphQL, SOAP requests |
| **Database Data** | SQL INSERT scripts for MySQL, PostgreSQL, SQL Server, Oracle |
| **Edge Cases** | SQL injection, XSS, boundary values, Unicode characters |
| **Performance Data** | JMeter, Locust, Gatling, LoadRunner compatible data |

### Architecture

- **No Login Required** - Instant access
- **No Database** - Browser session storage only
- **No Payment** - Completely free
- **No External Storage** - All processing done locally

### Technical Stack

**Backend:**
- Node.js + Express.js
- PDFKit, ExcelJS, DocX
- QRCode, bwip-js
- js-yaml

**Frontend:**
- React 18
- Tailwind CSS
- Lucide React icons
- Vite build tool

## 🚀 Quick Start

### Option 1: Docker (Recommended)

```bash
# Start with Docker Compose
docker-compose up -d

# Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:3001
```

### Option 2: Manual Setup

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Start backend (in one terminal)
cd backend && npm run dev

# Start frontend (in another terminal)
cd frontend && npm run dev

# Access the application at http://localhost:3000
```

## 🔒 Security Notes

⚠️ **Important**: All financial and government ID data is **FAKE** and generated for **TESTING PURPOSES ONLY**.

- Generated credit cards are Luhn-compliant but not valid
- Government IDs follow format patterns only
- Never use generated data for fraudulent purposes

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues and pull requests.

---

Built with ❤️ for the QA Community
