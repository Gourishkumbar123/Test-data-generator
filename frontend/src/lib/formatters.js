/**
 * Utility functions to format generated data in different formats
 */

/**
 * Convert JSON object to readable text format
 * @param {any} data - The data to format
 * @param {string} type - The type of generator (for custom formatting)
 * @returns {string} Formatted text
 */
export function formatAsText(data, type = 'default') {
  if (!data) return '';
  
  // Handle arrays
  if (Array.isArray(data)) {
    if (data.length === 0) return '(empty)';
    return data.map((item, index) => 
      formatAsText(item, type).split('\n').map((line, i) => 
        i === 0 ? `${index + 1}. ${line}` : `   ${line}`
      ).join('\n')
    ).join('\n\n');
  }
  
  // Handle primitives
  if (typeof data !== 'object' || data === null) {
    return String(data);
  }
  
  // Handle specific generator types with custom formatting
  switch (type) {
    case 'financial':
      return formatFinancialText(data);
    case 'personal':
      return formatPersonalText(data);
    case 'contact':
      return formatContactText(data);
    case 'address':
      return formatAddressText(data);
    case 'government':
      return formatGovernmentText(data);
    case 'company':
      return formatCompanyText(data);
    case 'database':
      return formatDatabaseText(data);
    case 'api':
      return formatApiPayloadText(data);
    case 'edge':
      return formatEdgeCaseText(data);
    case 'performance':
      return formatPerformanceText(data);
    case 'audio':
      return formatAudioText(data);
    case 'video':
      return formatVideoText(data);
    default:
      return formatGenericObject(data);
  }
}

/**
 * Format generic object as key-value pairs
 */
function formatGenericObject(obj, prefix = '') {
  return Object.entries(obj)
    .map(([key, value]) => {
      const formattedKey = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
      if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
        return `${prefix}${formattedKey}:\n${formatGenericObject(value, prefix + '  ')}`;
      }
      if (Array.isArray(value)) {
        if (value.length === 0) return `${prefix}${formattedKey}: (empty)`;
        return `${prefix}${formattedKey}:\n${value.map((v, i) => 
          `${prefix}  ${i + 1}. ${typeof v === 'object' ? formatGenericObject(v, prefix + '    ') : v}`
        ).join('\n')}`;
      }
      return `${prefix}${formattedKey}: ${value}`;
    })
    .join('\n');
}

/**
 * Format financial data (credit cards, bank accounts)
 */
function formatFinancialText(data) {
  const lines = [];
  
  if (data.cardType) {
    // Credit/Debit Card
    lines.push(`═══ CREDIT/DEBIT CARD ═══`);
    lines.push(`Card Type:      ${data.cardType}`);
    lines.push(`Card Number:    ${data.formattedNumber || data.cardNumber}`);
    lines.push(`CVV:            ${data.cvv}`);
    lines.push(`Expiry:         ${data.expiryMonth}/${data.expiryYear}`);
    lines.push(`Luhn Valid:     ${data.isLuhnValid ? 'Yes' : 'No'}`);
    lines.push(`Test Card:      ${data.isTestCard ? 'Yes' : 'No'}`);
    if (data.warning) lines.push(`\n${data.warning}`);
  } else if (data.bankName || data.accountNumber || data.routingNumber || data.ifscCode || data.sortCode || data.iban) {
    // Bank Account
    lines.push(`═══ BANK ACCOUNT ═══`);
    if (data.bankName) lines.push(`Bank Name:      ${data.bankName}`);
    if (data.accountNumber) lines.push(`Account Number: ${data.accountNumber}`);
    if (data.routingNumber) lines.push(`Routing Number: ${data.routingNumber}`);
    if (data.accountType) lines.push(`Account Type:   ${data.accountType}`);
    if (data.swift) lines.push(`SWIFT:          ${data.swift}`);
    if (data.ifscCode) lines.push(`IFSC Code:      ${data.ifscCode}`);
    if (data.micrCode) lines.push(`MICR Code:      ${data.micrCode}`);
    if (data.sortCode) lines.push(`Sort Code:      ${data.sortCode}`);
    if (data.iban) lines.push(`IBAN:           ${data.iban}`);
    if (data.bic) lines.push(`BIC:            ${data.bic}`);
    if (data.bankCode) lines.push(`Bank Code:      ${data.bankCode}`);
    if (data.branchCode) lines.push(`Branch Code:    ${data.branchCode}`);
    if (data.isTestData) lines.push(`Test Data:      ${data.isTestData ? 'Yes' : 'No'}`);
    if (data.warning) lines.push(`\n${data.warning}`);
  } else if (data.upiId) {
    // UPI ID
    lines.push(`═══ UPI ID ═══`);
    lines.push(`UPI ID: ${data.upiId}`);
  } else if (data.transactionId) {
    // Transaction ID
    lines.push(`═══ TRANSACTION ═══`);
    lines.push(`Transaction ID: ${data.transactionId}`);
  } else {
    // Fallback
    lines.push(formatGenericObject(data));
  }
  
  return lines.join('\n');
}

/**
 * Format personal information
 */
function formatPersonalText(data) {
  const lines = [];
  lines.push(`═══ PERSONAL INFORMATION ═══`);
  if (data.firstName) lines.push(`First Name:     ${data.firstName}`);
  if (data.lastName) lines.push(`Last Name:      ${data.lastName}`);
  if (data.fullName) lines.push(`Full Name:      ${data.fullName}`);
  if (data.email) lines.push(`Email:          ${data.email}`);
  if (data.phone) lines.push(`Phone:          ${data.phone}`);
  if (data.dob) lines.push(`Date of Birth:  ${data.dob}`);
  if (data.age) lines.push(`Age:            ${data.age}`);
  if (data.gender) lines.push(`Gender:         ${data.gender}`);
  if (data.nationality) lines.push(`Nationality:    ${data.nationality}`);
  if (data.country) lines.push(`Country:        ${data.country}`);
  if (data.maritalStatus) lines.push(`Marital Status: ${data.maritalStatus}`);
  if (data.bloodGroup) lines.push(`Blood Group:    ${data.bloodGroup}`);
  if (data.username) lines.push(`Username:       ${data.username}`);
  if (data.password) lines.push(`Password:       ${data.password}`);
  if (data.ipAddress) lines.push(`IP Address:     ${data.ipAddress}`);
  if (data.macAddress) lines.push(`MAC Address:    ${data.macAddress}`);
  if (data.userAgent) lines.push(`User Agent:     ${data.userAgent}`);
  return lines.join('\n');
}

/**
 * Format contact information
 */
function formatContactText(data) {
  const lines = [];
  lines.push(`═══ CONTACT INFORMATION ═══`);
  if (data.fullName) lines.push(`Name:           ${data.fullName}`);
  if (data.firstName) lines.push(`First Name:     ${data.firstName}`);
  if (data.lastName) lines.push(`Last Name:      ${data.lastName}`);
  if (data.email) lines.push(`Email:          ${data.email}`);
  if (data.phone) lines.push(`Phone:          ${data.phone}`);
  if (data.mobile) lines.push(`Mobile:         ${data.mobile}`);
  if (data.landline) lines.push(`Landline:       ${data.landline}`);
  if (data.whatsapp) lines.push(`WhatsApp:       ${data.whatsapp}`);
  if (data.telegram) lines.push(`Telegram:       ${data.telegram}`);
  if (data.skype) lines.push(`Skype:          ${data.skype}`);
  if (data.linkedin) lines.push(`LinkedIn:       ${data.linkedin}`);
  if (data.github) lines.push(`GitHub:         ${data.github}`);
  if (data.twitter) lines.push(`Twitter:        ${data.twitter}`);
  if (data.instagram) lines.push(`Instagram:      ${data.instagram}`);
  if (data.facebook) lines.push(`Facebook:       ${data.facebook}`);
  if (data.website) lines.push(`Website:        ${data.website}`);
  if (data.address) lines.push(`Address:        ${data.address}`);
  return lines.join('\n');
}

/**
 * Format address data
 */
function formatAddressText(data) {
  const lines = [];
  lines.push(`═══ ADDRESS ═══`);
  if (data.street) lines.push(`Street:         ${data.street}`);
  if (data.streetNumber) lines.push(`Street Number:  ${data.streetNumber}`);
  if (data.city) lines.push(`City:           ${data.city}`);
  if (data.state) lines.push(`State/Province: ${data.state}`);
  if (data.postalCode) lines.push(`Postal Code:    ${data.postalCode}`);
  if (data.zipCode) lines.push(`ZIP Code:       ${data.zipCode}`);
  if (data.country) lines.push(`Country:        ${data.country}`);
  if (data.countryCode) lines.push(`Country Code:   ${data.countryCode}`);
  if (data.fullAddress) lines.push(`Full Address:   ${data.fullAddress}`);
  if (data.latitude && data.longitude) {
    lines.push(`Coordinates:    ${data.latitude}, ${data.longitude}`);
  }
  if (data.timezone) lines.push(`Timezone:       ${data.timezone}`);
  return lines.join('\n');
}

/**
 * Format government IDs
 */
function formatGovernmentText(data) {
  const lines = [];
  lines.push(`═══ GOVERNMENT ID ═══`);
  if (data.pan) lines.push(`PAN:            ${data.pan}`);
  if (data.aadhaar) lines.push(`Aadhaar:        ${data.aadhaar}`);
  if (data.passport) lines.push(`Passport:       ${data.passport}`);
  if (data.drivingLicense) lines.push(`Driving License: ${data.drivingLicense}`);
  if (data.voterId) lines.push(`Voter ID:       ${data.voterId}`);
  if (data.gstin) lines.push(`GSTIN:          ${data.gstin}`);
  if (data.ssn) lines.push(`SSN:            ${data.ssn}`);
  if (data.nino) lines.push(`NINO:           ${data.nino}`);
  if (data.cnic) lines.push(`CNIC:           ${data.cnic}`);
  if (data.rfc) lines.push(`RFC:            ${data.rfc}`);
  if (data.cpf) lines.push(`CPF:            ${data.cpf}`);
  if (data.tfn) lines.push(`TFN:            ${data.tfn}`);
  if (data.sin) lines.push(`SIN:            ${data.sin}`);
  if (data.ird) lines.push(`IRD:            ${data.ird}`);
  if (data.warning) lines.push(`\n${data.warning}`);
  return lines.join('\n');
}

/**
 * Format company data
 */
function formatCompanyText(data) {
  const lines = [];
  lines.push(`═══ COMPANY DATA ═══`);
  if (data.companyName) lines.push(`Company Name:   ${data.companyName}`);
  if (data.employeeId) lines.push(`Employee ID:    ${data.employeeId}`);
  if (data.department) lines.push(`Department:     ${data.department}`);
  if (data.designation) lines.push(`Designation:    ${data.designation}`);
  if (data.salary) lines.push(`Salary:         ${data.salary}`);
  if (data.currency) lines.push(`Currency:       ${data.currency}`);
  if (data.joiningDate) lines.push(`Joining Date:   ${data.joiningDate}`);
  if (data.employeeType) lines.push(`Employee Type:  ${data.employeeType}`);
  if (data.manager) lines.push(`Manager:        ${data.manager}`);
  if (data.officeLocation) lines.push(`Office Location: ${data.officeLocation}`);
  if (data.workEmail) lines.push(`Work Email:     ${data.workEmail}`);
  if (data.workPhone) lines.push(`Work Phone:     ${data.workPhone}`);
  return lines.join('\n');
}

/**
 * Format database data
 */
function formatDatabaseText(data) {
  const lines = [];
  lines.push(`═══ DATABASE DATA ═══`);
  if (data.sql) lines.push(`SQL:\n${data.sql}`);
  if (data.insertStatements) {
    if (Array.isArray(data.insertStatements)) {
      lines.push(`INSERT Statements:`);
      data.insertStatements.forEach((stmt, i) => {
        lines.push(`  ${i + 1}. ${stmt}`);
      });
    } else {
      lines.push(`INSERT: ${data.insertStatements}`);
    }
  }
  if (data.tableName) lines.push(`Table: ${data.tableName}`);
  if (data.columns) lines.push(`Columns: ${Array.isArray(data.columns) ? data.columns.join(', ') : data.columns}`);
  if (data.dialect) lines.push(`Dialect: ${data.dialect}`);
  return lines.join('\n');
}

/**
 * Format API payload data
 */
function formatApiPayloadText(data) {
  const lines = [];
  lines.push(`═══ API PAYLOAD ═══`);
  if (data.json) lines.push(`JSON:\n${data.json}`);
  if (data.xml) lines.push(`XML:\n${data.xml}`);
  if (data.graphql) lines.push(`GraphQL:\n${data.graphql}`);
  if (data.soap) lines.push(`SOAP:\n${data.soap}`);
  if (data.method) lines.push(`Method: ${data.method}`);
  if (data.endpoint) lines.push(`Endpoint: ${data.endpoint}`);
  if (data.headers) lines.push(`Headers: ${JSON.stringify(data.headers, null, 2)}`);
  return lines.join('\n\n');
}

/**
 * Format edge case data
 */
function formatEdgeCaseText(data) {
  const lines = [];
  lines.push(`═══ EDGE CASE DATA ═══`);
  if (data.category) lines.push(`Category: ${data.category}`);
  if (data.payload) lines.push(`Payload: ${data.payload}`);
  if (data.description) lines.push(`Description: ${data.description}`);
  if (data.riskLevel) lines.push(`Risk Level: ${data.riskLevel}`);
  if (data.testType) lines.push(`Test Type: ${data.testType}`);
  return lines.join('\n');
}

/**
 * Format performance test data
 */
function formatPerformanceText(data) {
  const lines = [];
  lines.push(`═══ PERFORMANCE TEST DATA ═══`);
  if (data.tool) lines.push(`Tool: ${data.tool}`);
  if (data.scenario) lines.push(`Scenario: ${data.scenario}`);
  if (data.config) lines.push(`Config:\n${data.config}`);
  if (data.script) lines.push(`Script:\n${data.script}`);
  if (data.threads) lines.push(`Threads: ${data.threads}`);
  if (data.rampUp) lines.push(`Ramp-up: ${data.rampUp}`);
  if (data.duration) lines.push(`Duration: ${data.duration}`);
  return lines.join('\n');
}

/**
 * Format audio data
 */
function formatAudioText(data) {
  const lines = [];
  lines.push(`═══ AUDIO ═══`);
  if (data.filename) lines.push(`Filename:       ${data.filename}`);
  if (data.mimeType) lines.push(`MIME Type:      ${data.mimeType}`);
  if (data.format) lines.push(`Format:         ${data.format}`);
  if (data.duration) {
    if (typeof data.duration === 'object') {
      lines.push(`Duration:       ${data.duration.formatted || data.duration.seconds}s`);
    } else {
      lines.push(`Duration:       ${data.duration}s`);
    }
  }
  if (data.sampleRate) lines.push(`Sample Rate:    ${data.sampleRate} Hz`);
  if (data.channels) lines.push(`Channels:       ${data.channels}`);
  if (data.bitrate) lines.push(`Bitrate:        ${data.bitrate}`);
  if (data.sizeEstimate) lines.push(`Size Estimate:  ${data.sizeEstimate} KB`);
  if (data.frequency) lines.push(`Frequency:      ${data.frequency}`);
  if (data.isBase64) lines.push(`Encoding:       Base64 (WAV binary)`);
  if (data.isTestAudio) lines.push(`Test Audio:     ${data.isTestAudio ? 'Yes' : 'No'}`);
  if (data.disclaimer) lines.push(`\n${data.disclaimer}`);
  if (data.note) lines.push(`Note: ${data.note}`);
  return lines.join('\n');
}

/**
 * Format video data
 */
function formatVideoText(data) {
  const lines = [];
  lines.push(`═══ VIDEO ═══`);
  if (data.filename) lines.push(`Filename:       ${data.filename}`);
  if (data.mimeType) lines.push(`MIME Type:      ${data.mimeType}`);
  if (data.format) lines.push(`Format:         ${data.format}`);
  if (data.resolution) {
    if (typeof data.resolution === 'object') {
      lines.push(`Resolution:     ${data.resolution.label || data.resolution.width + 'x' + data.resolution.height}`);
      if (data.resolution.aspectRatio) lines.push(`Aspect Ratio:   ${data.resolution.aspectRatio}`);
    } else {
      lines.push(`Resolution:     ${data.resolution}`);
    }
  }
  if (data.duration) {
    if (typeof data.duration === 'object') {
      lines.push(`Duration:       ${data.duration.formatted || data.duration.seconds}s`);
    } else {
      lines.push(`Duration:       ${data.duration}s`);
    }
  }
  if (data.fps) lines.push(`FPS:            ${data.fps}`);
  if (data.bitrate) lines.push(`Bitrate:        ${data.bitrate}`);
  if (data.sizeEstimate) lines.push(`Size Estimate:  ${data.sizeEstimate} MB`);
  if (data.color) lines.push(`Color:          ${data.color}`);
  if (data.pattern) lines.push(`Pattern:        ${data.pattern}`);
  if (data.colors) lines.push(`Colors:         ${data.colors}`);
  if (data.description) lines.push(`Description:    ${data.description}`);
  if (data.watermark) {
    if (typeof data.watermark === 'object') {
      lines.push(`Watermark:      ${data.watermark.text} (${data.watermark.position}, ${data.watermark.opacity} opacity)`);
    } else {
      lines.push(`Watermark:      ${data.watermark}`);
    }
  }
  if (data.isTestVideo) lines.push(`Test Video:     ${data.isTestVideo ? 'Yes' : 'No'}`);
  if (data.disclaimer) lines.push(`\n${data.disclaimer}`);
  if (data.note) lines.push(`Note: ${data.note}`);
  return lines.join('\n');
}

/**
 * Download data in specified format
 */
export function downloadData(data, filename, format = 'json', type = 'default') {
  let content;
  let mimeType;
  let extension;
  
  switch (format) {
    case 'text':
      content = formatAsText(data, type);
      mimeType = 'text/plain';
      extension = 'txt';
      break;
    case 'json':
    default:
      content = JSON.stringify(data, null, 2);
      mimeType = 'application/json';
      extension = 'json';
      break;
  }
  
  const finalFilename = filename.endsWith(`.${extension}`) ? filename : `${filename}.${extension}`;
  
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = finalFilename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Copy data in specified format to clipboard
 */
export async function copyData(data, format = 'json', type = 'default') {
  const content = format === 'text' ? formatAsText(data, type) : JSON.stringify(data, null, 2);
  await navigator.clipboard.writeText(content);
}