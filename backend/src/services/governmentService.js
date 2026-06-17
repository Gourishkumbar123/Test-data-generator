// Government ID Generator Service
// WARNING: All generated data is for TESTING PURPOSES ONLY

const TESTING_DISCLAIMER = '⚠️ DISCLAIMER: This is artificially generated test data for software testing purposes only. NOT a valid government-issued identification document. Do not use for any illegal or fraudulent purposes.';

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateLetter() {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  return letters[randomInt(0, 25)];
}

function generateDigit() {
  return randomInt(0, 9).toString();
}

function generatePANNumber() {
  // Indian PAN Format: AAAAA0000A
  // First 5 characters: Letters (A-Z)
  // Next 4 characters: Numbers (0-9)
  // Last character: Letter (A-Z)
  
  const firstFive = Array(5).fill(null).map(() => generateLetter()).join('');
  const middleFour = Array(4).fill(null).map(() => generateDigit()).join('');
  const lastChar = generateLetter();
  
  return `${firstFive}${middleFour}${lastChar}`;
}

function generateAadhaarNumber() {
  // Aadhaar Format: XXXX XXXX XXXX (12 digits)
  const part1 = String(randomInt(1000, 9999));
  const part2 = String(randomInt(1000, 9999));
  const part3 = String(randomInt(1000, 9999));
  
  return `${part1} ${part2} ${part3}`;
}

function generatePassportNumber(country = 'India') {
  const formats = {
    India: () => {
      // Indian Passport Format: AXXXXXXXX (1 letter + 8 digits)
      const letter = generateLetter();
      const digits = Array(8).fill(null).map(() => generateDigit()).join('');
      return `A${digits}`;
    },
    USA: () => {
      // US Passport Format: CXXXXXXXX (1 letter + 8 digits)
      const letter = generateLetter();
      const digits = Array(8).fill(null).map(() => generateDigit()).join('');
      return `C${digits}`;
    },
    UK: () => {
      // UK Passport Format: XXXXXXXXX (9 digits)
      return Array(9).fill(null).map(() => generateDigit()).join('');
    },
    Canada: () => {
      // Canadian Passport Format: XXXXXXXXX (9 characters)
      return Array(9).fill(null).map(() => randomElement([generateLetter(), generateDigit()])).join('');
    },
    Australia: () => {
      // Australian Passport Format: NXXXXXXXX (1 letter + 8 digits)
      const letter = generateLetter();
      const digits = Array(8).fill(null).map(() => generateDigit()).join('');
      return `N${digits}`;
    },
    Germany: () => {
      // German Passport Format: CXXXXXXXXX (1 letter + 9 characters)
      const letter = generateLetter();
      const chars = Array(9).fill(null).map(() => randomElement([generateLetter(), generateDigit()])).join('');
      return `C${chars}`;
    },
    Singapore: () => {
      // Singapore Passport Format: SXXXXXXX (1 letter + 7 digits)
      const letter = generateLetter();
      const digits = Array(7).fill(null).map(() => generateDigit()).join('');
      return `S${digits}`;
    },
    UAE: () => {
      // UAE Passport Format: EXXYYYYYY (1 letter + 2 letters + 6 digits)
      const e = 'E';
      const middleLetters = Array(2).fill(null).map(() => generateLetter()).join('');
      const digits = Array(6).fill(null).map(() => generateDigit()).join('');
      return `${e}${middleLetters}${digits}`;
    }
  };
  
  const format = formats[country] || formats.India;
  return format();
}

function generateDrivingLicense(country = 'USA') {
  const formats = {
    USA: () => {
      // US License varies by state, using generic format
      const stateCodes = ['CA', 'NY', 'TX', 'FL', 'IL', 'PA', 'OH', 'GA', 'NC', 'MI'];
      const letters = Array(2).fill(null).map(() => generateLetter()).join('');
      const digits = Array(8).fill(null).map(() => generateDigit()).join('');
      return `${randomElement(stateCodes)}${letters}${digits}`;
    },
    India: () => {
      // Indian DL Format: XX-YYYYXXXXXXX (2 letter state code + 2 digits + 7 alphanumeric)
      const stateCodes = ['DL', 'MH', 'KA', 'TN', 'AP', 'UP', 'GJ', 'WB', 'RJ', 'MP'];
      const year = String(randomInt(2020, 2024));
      const code = randomInt(10, 99);
      const chars = Array(7).fill(null).map(() => randomElement([generateLetter(), generateDigit()])).join('');
      return `${randomElement(stateCodes)}${year.slice(-2)}${code}${chars}`;
    },
    UK: () => {
      // UK License: XXXXXXXX9999999 (16 characters)
      const chars = Array(16).fill(null).map(() => randomElement([generateLetter(), generateDigit()])).join('');
      return chars;
    },
    Canada: () => {
      // Canadian License: XXXXXXXXXXX (10 characters)
      const chars = Array(10).fill(null).map(() => randomElement([generateLetter(), generateDigit()])).join('');
      return chars;
    },
    Australia: () => {
      // Australian License: XXXXXXXX (8 characters)
      const chars = Array(8).fill(null).map(() => randomElement([generateLetter(), generateDigit()])).join('');
      return chars;
    },
    Germany: () => {
      // German License: XXXXXXXX (8 characters, usually letters+numbers)
      const chars = Array(8).fill(null).map(() => randomElement([generateLetter(), generateDigit()])).join('');
      return chars;
    },
    Singapore: () => {
      // Singapore License: SXXXXXXX (1 letter + 7 digits)
      const digits = Array(7).fill(null).map(() => generateDigit()).join('');
      return `S${digits}`;
    },
    UAE: () => {
      // UAE License: XXXXXXXX (8 characters)
      const chars = Array(8).fill(null).map(() => randomElement([generateLetter(), generateDigit()])).join('');
      return chars;
    }
  };
  
  const format = formats[country] || formats.USA;
  return format();
}

function generateVoterId() {
  // Indian Voter ID Format: ABCDE1234567 (3 letters + 4 digits + 3 letters)
  const firstThree = Array(3).fill(null).map(() => generateLetter()).join('');
  const digits = Array(4).fill(null).map(() => generateDigit()).join('');
  const lastThree = Array(3).fill(null).map(() => generateLetter()).join('');
  return `${firstThree}${digits}${lastThree}`;
}

function generateGSTIN() {
  // Indian GSTIN Format: 27AABCU9603R1ZM
  // 2 digits: State code
  // 10 characters: PAN
  // 1 character: Number (1-9)
  // 1 character: Z
  // 1 character: Check character
  
  const stateCodes = ['27', '19', '22', '24', '23', '29', '30', '11', '07', '09'];
  const pan = generatePANNumber();
  const number = String(randomInt(1, 9));
  const z = 'Z';
  const checkChar = generateLetter();
  
  return `${randomElement(stateCodes)}${pan.slice(0, 10)}${number}${z}${checkChar}`;
}

function generateGovernmentId(type = 'pan') {
  const generators = {
    pan: () => ({
      type: 'PAN Card',
      idNumber: generatePANNumber(),
      format: 'AAAAA0000A',
      country: 'India',
      disclaimer: TESTING_DISCLAIMER
    }),
    aadhaar: () => ({
      type: 'Aadhaar Card',
      idNumber: generateAadhaarNumber(),
      format: 'XXXX XXXX XXXX',
      country: 'India',
      disclaimer: TESTING_DISCLAIMER
    }),
    passport: () => ({
      type: 'Passport',
      idNumber: generatePassportNumber(),
      format: 'A1234567',
      country: 'India',
      disclaimer: TESTING_DISCLAIMER
    }),
    driving_license: () => ({
      type: 'Driving License',
      idNumber: generateDrivingLicense(),
      format: 'XX-YY-XXXXXXX',
      country: 'USA',
      disclaimer: TESTING_DISCLAIMER
    }),
    voter_id: () => ({
      type: 'Voter ID',
      idNumber: generateVoterId(),
      format: 'AAA1234AAA',
      country: 'India',
      disclaimer: TESTING_DISCLAIMER
    }),
    gstin: () => ({
      type: 'GSTIN',
      idNumber: generateGSTIN(),
      format: '27AABCU9603R1ZM',
      country: 'India',
      disclaimer: TESTING_DISCLAIMER
    })
  };
  
  const generator = generators[type] || generators.pan;
  return generator();
}

function generateAllGovernmentIds() {
  return {
    pan: generateGovernmentId('pan'),
    aadhaar: generateGovernmentId('aadhaar'),
    passport: generateGovernmentId('passport'),
    driving_license: generateGovernmentId('driving_license'),
    voter_id: generateGovernmentId('voter_id'),
    gstin: generateGovernmentId('gstin')
  };
}

export {
  generatePANNumber,
  generateAadhaarNumber,
  generatePassportNumber,
  generateDrivingLicense,
  generateVoterId,
  generateGSTIN,
  generateGovernmentId,
  generateAllGovernmentIds,
  TESTING_DISCLAIMER
};
