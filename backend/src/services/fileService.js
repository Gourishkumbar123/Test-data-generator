// File Generator Service
import PDFDocument from 'pdfkit';
import ExcelJS from 'exceljs';
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from 'docx';
import yaml from 'js-yaml';
import { v4 as uuidv4 } from 'uuid';
import { generateText } from './textService.js';
import { generatePersonalInfo } from './personalService.js';
import { generateAddress } from './addressService.js';
import { generateFinancialData } from './financialService.js';
import { generateEmployeeData } from './companyService.js';

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Generate sample data for files
function generateSampleData(type, count = 10) {
  const data = [];
  for (let i = 0; i < count; i++) {
    switch (type) {
      case 'users':
        const personal = generatePersonalInfo();
        const address = generateAddress();
        data.push({
          id: i + 1,
          firstName: personal.firstName,
          lastName: personal.lastName,
          email: `${personal.firstName.toLowerCase()}.${personal.lastName.toLowerCase()}${i}@example.com`,
          gender: personal.gender,
          age: personal.age,
          phone: `+1 ${randomInt(200, 999)} ${randomInt(200, 999)} ${randomInt(1000, 9999)}`,
          address: address.fullAddress,
          city: address.city,
          state: address.state,
          country: address.country,
          postalCode: address.postalCode,
          isActive: randomElement([true, true, true, false])
        });
        break;
      case 'products':
        data.push({
          id: i + 1,
          name: `Product ${randomElement(['Alpha', 'Beta', 'Gamma', 'Delta', 'Omega'])} ${randomInt(100, 999)}`,
          category: randomElement(['Electronics', 'Clothing', 'Home & Garden', 'Sports', 'Books', 'Toys']),
          price: (Math.random() * 1000).toFixed(2),
          stock: randomInt(0, 500),
          sku: `SKU-${String(i + 1).padStart(6, '0')}`,
          rating: (3 + Math.random() * 2).toFixed(1),
          createdAt: new Date(Date.now() - randomInt(0, 365) * 24 * 60 * 60 * 1000).toISOString()
        });
        break;
      case 'orders':
        data.push({
          orderId: `ORD-${String(randomInt(10000, 99999))}`,
          customerId: randomInt(1, 1000),
          productId: randomInt(1, 500),
          quantity: randomInt(1, 10),
          totalAmount: (Math.random() * 5000).toFixed(2),
          status: randomElement(['pending', 'processing', 'shipped', 'delivered', 'cancelled']),
          orderDate: new Date(Date.now() - randomInt(0, 90) * 24 * 60 * 60 * 1000).toISOString(),
          shippingAddress: generateAddress('US').fullAddress
        });
        break;
      case 'transactions':
        const financial = generateFinancialData();
        data.push({
          transactionId: `TXN-${Date.now()}-${randomInt(1000, 9999)}`,
          amount: (Math.random() * 10000).toFixed(2),
          currency: 'USD',
          cardLast4: financial.cardNumber.slice(-4),
          cardType: financial.cardType,
          status: randomElement(['success', 'pending', 'failed', 'refunded']),
          merchant: `Merchant ${randomInt(1, 100)}`,
          transactionDate: new Date(Date.now() - randomInt(0, 30) * 24 * 60 * 60 * 1000).toISOString(),
          isTestTransaction: true
        });
        break;
      case 'employees':
        const emp = generateEmployeeData();
        data.push({
          employeeId: emp.employeeId,
          name: emp.fullName,
          email: emp.email,
          department: emp.department,
          designation: emp.designation,
          organization: emp.organization,
          joiningDate: emp.joiningDate,
          salary: emp.salaryRange.maxAnnual,
          status: emp.status
        });
        break;
      default:
        data.push({
          id: i + 1,
          field1: `Value ${randomInt(1, 100)}`,
          field2: `Data ${randomInt(1, 100)}`,
          field3: randomElement(['Option A', 'Option B', 'Option C'])
        });
    }
  }
  return data;
}

// TXT File Generator
function generateTxtFile(options = {}) {
  const { content = 'sample', lines = 10 } = options;
  
  let text = '';
  for (let i = 0; i < lines; i++) {
    text += `${i + 1}. ${generateText({ type: 'random_sentences', count: 5 })}\n`;
  }
  
  return {
    filename: `test_data_${Date.now()}.txt`,
    content: text,
    mimeType: 'text/plain'
  };
}

// CSV File Generator
function generateCsvFile(options = {}) {
  const { type = 'users', rows = 10, includeHeaders = true } = options;
  
  const data = generateSampleData(type, rows);
  const headers = Object.keys(data[0]);
  
  let csv = includeHeaders ? headers.join(',') + '\n' : '';
  
  data.forEach(row => {
    const values = headers.map(h => {
      const val = row[h];
      if (typeof val === 'string' && (val.includes(',') || val.includes('"') || val.includes('\n'))) {
        return `"${val.replace(/"/g, '""')}"`;
      }
      return val;
    });
    csv += values.join(',') + '\n';
  });
  
  return {
    filename: `${type}_${Date.now()}.csv`,
    content: csv,
    mimeType: 'text/csv',
    rowCount: rows
  };
}

// JSON File Generator
function generateJsonFile(options = {}) {
  const { type = 'users', count = 10, pretty = true } = options;
  
  const data = generateSampleData(type, count);
  
  return {
    filename: `${type}_${Date.now()}.json`,
    content: pretty ? JSON.stringify(data, null, 2) : JSON.stringify(data),
    mimeType: 'application/json',
    recordCount: count
  };
}

// XML File Generator
function generateXmlFile(options = {}) {
  const { type = 'users', count = 10 } = options;
  
  const data = generateSampleData(type, count);
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += `<${type}>\n`;
  
  data.forEach((item, index) => {
    xml += `  <item>\n`;
    Object.entries(item).forEach(([key, value]) => {
      const xmlKey = key.replace(/([A-Z])/g, '_$1').toLowerCase();
      xml += `    <${xmlKey}>${value !== null && value !== undefined ? String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') : ''}</${xmlKey}>\n`;
    });
    xml += `  </item>\n`;
  });
  
  xml += `</${type}>`;
  
  return {
    filename: `${type}_${Date.now()}.xml`,
    content: xml,
    mimeType: 'application/xml',
    recordCount: count
  };
}

// YAML File Generator
function generateYamlFile(options = {}) {
  const { type = 'users', count = 10 } = options;
  
  const data = generateSampleData(type, count);
  
  return {
    filename: `${type}_${Date.now()}.yaml`,
    content: yaml.dump({ [type]: data }, { indent: 2 }),
    mimeType: 'application/x-yaml',
    recordCount: count
  };
}

// SQL File Generator
function generateSqlFile(options = {}) {
  const { type = 'users', count = 10, database = 'mysql' } = options;
  
  const data = generateSampleData(type, count);
  const tableName = type;
  
  let sql = `-- SQL INSERT statements for ${tableName}\n`;
  sql += `-- Generated for testing purposes only\n`;
  sql += `-- Database: ${database}\n\n`;
  
  const columnNames = Object.keys(data[0]);
  const insertType = database === 'postgresql' ? 'INSERT INTO' : 'INSERT INTO';
  
  data.forEach(row => {
    const values = columnNames.map(col => {
      const val = row[col];
      if (val === null || val === undefined) return 'NULL';
      if (typeof val === 'boolean') return val ? 1 : 0;
      if (typeof val === 'number') return val;
      return `'${String(val).replace(/'/g, "''")}'`;
    });
    sql += `${insertType} ${tableName} (${columnNames.join(', ')}) VALUES (${values.join(', ')});\n`;
  });
  
  sql += `\n-- Total records: ${count}\n`;
  
  return {
    filename: `${tableName}_${Date.now()}.sql`,
    content: sql,
    mimeType: 'application/sql',
    recordCount: count,
    database
  };
}

// LOG File Generator
function generateLogFile(options = {}) {
  const { lines = 100, logLevel = 'all' } = options;
  
  const levels = ['DEBUG', 'INFO', 'WARN', 'ERROR', 'FATAL'];
  const components = ['AuthService', 'UserController', 'DatabaseService', 'PaymentService', 'EmailService', 'CacheService', 'APIGateway', 'WorkerService'];
  const messages = [
    'Request processed successfully',
    'User authentication completed',
    'Database query executed',
    'Payment transaction processed',
    'Email notification sent',
    'Cache invalidated',
    'Session created',
    'Token refreshed',
    'Rate limit exceeded',
    'Connection timeout'
  ];
  
  let log = `-- Application Log Generated at ${new Date().toISOString()} --\n\n`;
  
  for (let i = 0; i < lines; i++) {
    const timestamp = new Date(Date.now() - randomInt(0, 7 * 24 * 60 * 60 * 1000)).toISOString();
    const level = randomElement(levels);
    const component = randomElement(components);
    const message = randomElement(messages);
    const requestId = uuidv4().slice(0, 8);
    
    log += `[${timestamp}] ${level.padEnd(5)} [${component}] ${message} (request_id=${requestId})\n`;
  }
  
  return {
    filename: `application_${Date.now()}.log`,
    content: log,
    mimeType: 'text/plain'
  };
}

// PDF File Generator (returns base64)
async function generatePdfFile(options = {}) {
  const { type = 'users', count = 10, title = 'Test Data Report' } = options;
  
  const data = generateSampleData(type, count);
  
  return new Promise((resolve) => {
    const doc = new PDFDocument({ margin: 50 });
    const chunks = [];
    
    doc.on('data', chunk => chunks.push(chunk));
    doc.on('end', () => {
      const pdfBuffer = Buffer.concat(chunks);
      resolve({
        filename: `${type}_${Date.now()}.pdf`,
        content: pdfBuffer.toString('base64'),
        mimeType: 'application/pdf',
        recordCount: count,
        isBase64: true
      });
    });
    
    // Header
    doc.fontSize(20).text(title, { align: 'center' });
    doc.moveDown();
    doc.fontSize(10).text(`Generated: ${new Date().toISOString()}`, { align: 'center' });
    doc.text(`Records: ${count}`, { align: 'center' });
    doc.moveDown(2);
    
    // Table header
    const headers = Object.keys(data[0]);
    const startX = 50;
    let startY = doc.y;
    const colWidth = (doc.page.width - 100) / Math.min(headers.length, 4);
    
    doc.fontSize(8).font('Helvetica-Bold');
    headers.slice(0, 4).forEach((header, i) => {
      doc.text(header, startX + i * colWidth, startY, { width: colWidth });
    });
    startY += 15;
    
    doc.font('Helvetica');
    data.forEach((row, rowIndex) => {
      if (startY > doc.page.height - 50) {
        doc.addPage();
        startY = 50;
      }
      
      headers.slice(0, 4).forEach((header, i) => {
        const value = String(row[header] || '').substring(0, 20);
        doc.text(value, startX + i * colWidth, startY, { width: colWidth });
      });
      startY += 15;
    });
    
    // Footer
    doc.fontSize(8).text('⚠️ This is generated test data for software testing purposes only.', 50, doc.page.height - 50, { align: 'center' });
    
    doc.end();
  });
}

// DOCX File Generator
async function generateDocxFile(options = {}) {
  const { type = 'users', count = 10, title = 'Test Data Report' } = options;
  
  const data = generateSampleData(type, count);
  
  const doc = new Document({
    sections: [{
      properties: {},
      children: [
        new Paragraph({
          text: title,
          heading: HeadingLevel.TITLE
        }),
        new Paragraph({
          children: [
            new TextRun({ text: `Generated: ${new Date().toISOString()}`, italics: true })
          ]
        }),
        new Paragraph({
          children: [
            new TextRun({ text: `Records: ${count}`, italics: true })
          ]
        }),
        new Paragraph({ text: '' }),
        new Paragraph({
          children: [
            new TextRun({ text: 'Sample Data:', bold: true })
          ]
        }),
        ...data.slice(0, 5).map((item, index) => {
          const details = Object.entries(item)
            .slice(0, 4)
            .map(([key, value]) => `${key}: ${value}`)
            .join(' | ');
          return new Paragraph({
            text: `${index + 1}. ${details}`
          });
        }),
        new Paragraph({ text: '' }),
        new Paragraph({
          children: [
            new TextRun({ text: '⚠️ This is generated test data for software testing purposes only.', italics: true })
          ]
        })
      ]
    }]
  });
  
  const buffer = await Packer.toBuffer(doc);
  
  return {
    filename: `${type}_${Date.now()}.docx`,
    content: buffer.toString('base64'),
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    recordCount: count,
    isBase64: true
  };
}

// XLSX File Generator
async function generateXlsxFile(options = {}) {
  const { type = 'users', count = 100 } = options;
  
  const data = generateSampleData(type, count);
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'QA Test Data Generator';
  workbook.created = new Date();
  
  // Main data sheet
  const worksheet = workbook.addWorksheet(type);
  const headers = Object.keys(data[0]);
  
  // Add headers
  worksheet.addRow(headers);
  
  // Style headers
  worksheet.getRow(1).font = { bold: true };
  worksheet.getRow(1).fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FF4F81BD' }
  };
  worksheet.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
  
  // Add data
  data.forEach(row => {
    worksheet.addRow(Object.values(row));
  });
  
  // Auto-fit columns
  worksheet.columns.forEach(column => {
    column.width = 15;
  });
  
  // Summary sheet
  const summarySheet = workbook.addWorksheet('Summary');
  summarySheet.addRow(['QA Test Data Generator - Summary']);
  summarySheet.addRow(['']);
  summarySheet.addRow(['Generated At:', new Date().toISOString()]);
  summarySheet.addRow(['Record Type:', type]);
  summarySheet.addRow(['Record Count:', count]);
  summarySheet.addRow(['']);
  summarySheet.addRow(['⚠️ This is generated test data for software testing purposes only.']);
  
  summarySheet.getRow(1).font = { bold: true, size: 14 };
  
  const buffer = await workbook.xlsx.writeBuffer();
  
  return {
    filename: `${type}_${Date.now()}.xlsx`,
    content: buffer.toString('base64'),
    mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    recordCount: count,
    isBase64: true
  };
}

// PPTX File Generator
async function generatePptxFile(options = {}) {
  const { type = 'users', count = 10, title = 'Test Data Report' } = options;
  
  const data = generateSampleData(type, count);
  
  // For simplicity, we'll create a JSON representation
  // A full PPTX implementation would use a library like pptxgenjs
  
  return {
    filename: `${type}_${Date.now()}.pptx`,
    content: JSON.stringify({
      title,
      generated: new Date().toISOString(),
      recordCount: count,
      dataType: type,
      note: '⚠️ This is generated test data for software testing purposes only.'
    }),
    mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    recordCount: count
  };
}

export {
  generateSampleData,
  generateTxtFile,
  generateCsvFile,
  generateJsonFile,
  generateXmlFile,
  generateYamlFile,
  generateSqlFile,
  generateLogFile,
  generatePdfFile,
  generateDocxFile,
  generateXlsxFile,
  generatePptxFile
};
