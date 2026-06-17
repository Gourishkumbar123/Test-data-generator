// Financial Test Data Generator Service
// WARNING: All data generated is for TESTING PURPOSES ONLY

const TESTING_WARNING = '⚠️ WARNING: This is generated test data for software testing purposes only. Not valid for actual financial transactions.';

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Luhn Algorithm for generating valid test card numbers
function luhnChecksum(cardNumber) {
  const digits = cardNumber.split('').map(Number);
  let sum = 0;
  let isEven = false;
  
  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = digits[i];
    if (isEven) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    isEven = !isEven;
  }
  return sum % 10 === 0;
}

function generatePartialCardNumber(prefix, length) {
  let number = prefix;
  while (number.length < length - 1) {
    number += randomInt(0, 9).toString();
  }
  
  // Calculate check digit using Luhn algorithm
  let sum = 0;
  let isEven = true;
  
  for (let i = number.length - 1; i >= 0; i--) {
    let digit = parseInt(number[i]);
    if (isEven) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    isEven = !isEven;
  }
  
  const checkDigit = (10 - (sum % 10)) % 10;
  return number + checkDigit.toString();
}

function generateCreditCard(type = 'random') {
  const cardTypes = {
    Visa: { prefix: '4', length: 16, name: 'Visa' },
    Mastercard: { prefix: '51', length: 16, name: 'Mastercard' },
    Mastercard2: { prefix: '52', length: 16, name: 'Mastercard' },
    Mastercard3: { prefix: '53', length: 16, name: 'Mastercard' },
    Mastercard4: { prefix: '54', length: 16, name: 'Mastercard' },
    Mastercard5: { prefix: '55', length: 16, name: 'Mastercard' },
    Amex: { prefix: '34', length: 15, name: 'American Express' },
    Amex2: { prefix: '37', length: 15, name: 'American Express' },
    Discover: { prefix: '6011', length: 16, name: 'Discover' },
    RuPay: { prefix: '65', length: 16, name: 'RuPay' },
    JCB: { prefix: '3528', length: 16, name: 'JCB' },
    DinersClub: { prefix: '300', length: 14, name: 'Diners Club' }
  };
  
  let selectedType;
  if (type === 'random') {
    const types = Object.keys(cardTypes);
    selectedType = cardTypes[randomElement(types)];
  } else if (type === 'Visa') {
    selectedType = cardTypes.Visa;
  } else if (type === 'Mastercard') {
    selectedType = cardTypes[`Mastercard${randomInt(1, 5)}`];
  } else if (type === 'Amex') {
    selectedType = cardTypes[`Amex${randomInt(1, 2)}`];
  } else if (type === 'RuPay') {
    selectedType = cardTypes.RuPay;
  } else if (type === 'Discover') {
    selectedType = cardTypes.Discover;
  } else {
    selectedType = cardTypes.Visa;
  }
  
  const cardNumber = generatePartialCardNumber(selectedType.prefix, selectedType.length);
  
  // Format card number
  let formattedNumber;
  if (selectedType.name === 'American Express') {
    formattedNumber = `${cardNumber.slice(0, 4)} ${cardNumber.slice(4, 10)} ${cardNumber.slice(10)}`;
  } else {
    formattedNumber = cardNumber.match(/.{1,4}/g)?.join(' ') || cardNumber;
  }
  
  return {
    cardType: selectedType.name,
    cardNumber,
    formattedNumber,
    cvv: selectedType.name === 'American Express' ? randomInt(1000, 9999).toString() : randomInt(100, 999).toString(),
    expiryMonth: String(randomInt(1, 12)).padStart(2, '0'),
    expiryYear: String(randomInt(new Date().getFullYear(), new Date().getFullYear() + 5)),
    isLuhnValid: true,
    isTestCard: true,
    warning: TESTING_WARNING
  };
}

function generateDebitCard(type = 'random') {
  const card = generateCreditCard(type);
  card.cardType = `${card.cardType} (Debit)`;
  return card;
}

function generateCVV(cardType = 'any') {
  if (cardType === 'Amex' || cardType === 'American Express') {
    return randomInt(1000, 9999).toString();
  }
  return randomInt(100, 999).toString();
}

function generateExpiryDate() {
  const month = String(randomInt(1, 12)).padStart(2, '0');
  const year = String(randomInt(new Date().getFullYear(), new Date().getFullYear() + 5));
  return {
    month,
    year,
    formatted: `${month}/${year.slice(-2)}`,
    isExpired: false
  };
}

function generateBankAccountNumber(country = 'US') {
  const formats = {
    US: () => {
      const routingNumber = `${randomInt(1, 9)}${randomInt(0, 9)}${randomInt(0, 9)}${randomInt(0, 9)}${randomInt(0, 9)}${randomInt(0, 9)}${randomInt(0, 9)}${randomInt(0, 9)}${randomInt(1, 9)}`;
      const accountNumber = String(randomInt(100000000, 999999999));
      return {
        bankName: `Test Bank ${randomInt(100, 999)}`,
        accountNumber,
        routingNumber,
        accountType: randomElement(['Checking', 'Savings']),
        swift: generateSWIFTCode()
      };
    },
    India: () => ({
      bankName: `Test Bank ${randomElement(['SBI', 'HDFC', 'ICICI', 'Axis', 'Punjab National'])}`,
      accountNumber: String(randomInt(100000000000, 999999999999)),
      ifscCode: generateIFSCCode(),
      accountType: randomElement(['Savings', 'Current']),
      micrCode: `${randomInt(100, 999)}${randomInt(100, 999)}${randomInt(100, 999)}`
    }),
    UK: () => ({
      bankName: `Test Bank ${randomInt(100, 999)}`,
      sortCode: `${randomInt(10, 99)}-${randomInt(10, 99)}-${randomInt(10, 99)}`,
      accountNumber: String(randomInt(10000000, 99999999)),
      iban: generateIBAN('GB'),
      accountType: randomElement(['Personal', 'Business'])
    }),
    Germany: () => ({
      bankName: `Test Bank ${randomInt(100, 999)}`,
      iban: generateIBAN('DE'),
      bic: generateSWIFTCode('DE'),
      accountType: randomElement(['Giro', 'Tagesgeld'])
    }),
    Singapore: () => ({
      bankName: `Test Bank ${randomElement(['DBS', 'OCBC', 'UOB'])}`,
      accountNumber: String(randomInt(100000000, 999999999)),
      bankCode: `${randomInt(100, 999)}`,
      branchCode: `${randomInt(100, 999)}`
    }),
    UAE: () => ({
      bankName: `Test Bank ${randomElement(['Emirates NBD', 'Abu Dhabi Commercial Bank', 'Standard Chartered'])}`,
      accountNumber: String(randomInt(100000000, 999999999)),
      iban: generateIBAN('AE'),
      accountType: randomElement(['Savings', 'Current'])
    })
  };
  
  const format = formats[country] || formats.US;
  const result = format();
  result.isTestData = true;
  result.warning = TESTING_WARNING;
  return result;
}

function generateIFSCCode() {
  const bankCodes = ['SBIN', 'HDFC0', 'ICIC0', 'UTIB0', 'PUNB0', 'BARB0', 'CNRB0', 'UBIN0'];
  const bankCode = randomElement(bankCodes);
  const middle = randomInt(0, 9).toString();
  const end = `${randomInt(1000, 9999)}`;
  return `${bankCode}${middle}${end}`.slice(0, 11);
}

function generateSWIFTCode(country = 'US') {
  const countryCodes = {
    US: 'USB',
    UK: 'GB',
    DE: 'DE',
    FR: 'FR',
    IN: 'IN',
    SG: 'SG',
    AE: 'AE',
    AU: 'AU',
    CA: 'CA',
    JP: 'JP',
    CN: 'CN',
    HK: 'HK'
  };
  
  const cc = countryCodes[country] || 'XX';
  const bankCode = String.fromCharCode(65 + randomInt(0, 25)) + String.fromCharCode(65 + randomInt(0, 25));
  const location = `${randomInt(0, 9)}${randomInt(0, 9)}`;
  const branch = `${randomInt(0, 9)}${randomInt(0, 9)}`;
  
  return `${bankCode}${cc}${location}${branch}`;
}

function generateIBAN(country = 'US') {
  const countryCodes = {
    GB: 'GB',
    DE: 'DE',
    FR: 'FR',
    IT: 'IT',
    ES: 'ES',
    NL: 'NL',
    BE: 'BE',
    AT: 'AT',
    CH: 'CH',
    IN: 'IN',
    SG: 'SG',
    AE: 'AE',
    AU: 'AU',
    CA: 'CA'
  };
  
  const cc = countryCodes[country] || 'XX';
  let checkDigits = `${randomInt(10, 99)}`;
  let bban = '';
  
  const length = country === 'GB' ? 22 : 18;
  while (bban.length < length - 4) {
    bban += randomInt(0, 9).toString();
  }
  
  return `${cc}${checkDigits}${bban}`;
}

function generateUPIId() {
  const names = ['user', 'test', 'demo', 'qa', 'payment', 'verify'];
  const domains = ['upi', 'pay', 'google', 'phonepe', 'paytm'];
  const name = randomElement(names);
  const number = randomInt(100, 999);
  const domain = randomElement(domains);
  return `${name}${number}@${domain}`;
}

function generateTransactionId() {
  const prefixes = ['TXN', 'TRX', 'PAY', 'REF', 'INV', 'ORD'];
  const timestamp = Date.now().toString().slice(-10);
  const random = randomInt(1000, 9999);
  return `${randomElement(prefixes)}${timestamp}${random}`;
}

function generateFinancialData(options = {}) {
  const {
    cardType = 'random',
    count = 1,
    includeWarnings = true
  } = options;
  
  const results = [];
  for (let i = 0; i < count; i++) {
    const card = generateCreditCard(cardType);
    results.push(card);
  }
  
  return count === 1 ? results[0] : results;
}

function generateBankAccountData(count = 1, country = 'US') {
  const results = [];
  for (let i = 0; i < count; i++) {
    results.push(generateBankAccountNumber(country));
  }
  return count === 1 ? results[0] : results;
}

export {
  generateCreditCard,
  generateDebitCard,
  generateCVV,
  generateExpiryDate,
  generateBankAccountNumber,
  generateIFSCCode,
  generateSWIFTCode,
  generateIBAN,
  generateUPIId,
  generateTransactionId,
  generateFinancialData,
  generateBankAccountData,
  TESTING_WARNING
};
