// Edge Case & Performance Testing Data Generator Service

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Edge Case Data Generator
function generateEdgeCases() {
  return {
    emptyValues: {
      emptyString: '',
      emptyArray: [],
      emptyObject: {},
      nullValue: null,
      undefinedValue: undefined,
      whitespaceOnly: '   ',
      tabOnly: '\t',
      newlineOnly: '\n',
      zeroAsNumber: 0,
      falseAsBoolean: false
    },
    nullValues: {
      explicitNull: null,
      nullInObject: { key: null },
      nullInArray: [null, null, null],
      nullInNestedObject: { level1: { level2: null } }
    },
    maximumLengthStrings: {
      varcharMax: 'a'.repeat(255),
      textMax: 'a'.repeat(1000),
      mediumtextMax: 'a'.repeat(10000),
      longtextMax: 'a'.repeat(100000),
      emailMax: 'a'.repeat(50) + '@' + 'b'.repeat(50) + '.com',
      urlMax: 'https://' + 'a'.repeat(200) + '.com',
      filenameMax: 'a'.repeat(100) + '.txt'
    },
    minimumLengthStrings: {
      singleChar: 'a',
      singleDigit: '1',
      singleLetter: 'X',
      emptyString: ''
    },
    specialCharacters: {
      htmlTags: '<div class="test"><script>alert("XSS")</script></div>',
      quotes: '"double quotes" and \'single quotes\'',
      backticks: '`backticks`',
      angleBrackets: '<tag attribute="value">content</tag>',
      ampersand: 'Tom & Jerry',
      pipe: 'option1 | option2',
      backslash: 'C:\\Windows\\System32',
      forwardSlash: 'user/path/to/file',
      atSymbol: 'user@example.com',
      hashSymbol: '#hashtag',
      dollarSign: '$100.00',
      percentSign: '100%'
    },
    unicodeCharacters: {
      chinese: '简体中文',
      japanese: '日本語',
      korean: '한국어',
      arabic: 'العربية',
      russian: 'Русский язык',
      greek: 'Ελληνικά',
      emojis: '🎉🎊🚀💻🧪✅❌⚠️🔥⭐✨',
      mixedUnicode: 'Hello 世界 🌍 αβγδ'
    },
    sqlInjectionSamples: [
      "' OR '1'='1",
      "'; DROP TABLE users; --",
      "1' AND '1'='1",
      "admin'--",
      "1; DELETE FROM users WHERE '1'='1",
      "UNION SELECT * FROM users--",
      "'; EXEC xp_cmdshell 'dir'; --",
      "1' OR '1'='1' --",
      "a' OR 1=1 --",
      "1' AND 1=2 UNION SELECT 1,2,3--"
    ],
    xssSamples: [
      '<script>alert("XSS")</script>',
      '<img src=x onerror="alert(\'XSS\')">',
      '<svg onload="alert(\'XSS\')">',
      'javascript:alert("XSS")',
      '<iframe src="javascript:alert(\'XSS\')">',
      '<body onload="alert(\'XSS\')">',
      '<input onfocus="alert(\'XSS\')" autofocus>',
      "';alert(String.fromCharCode(88,83,83))//';alert(String.fromCharCode(88,83,83))//",
      '<meta http-equiv="refresh" content="0;url=javascript:alert(\'XSS\')">',
      '<embed src="javascript:alert(\'XSS\')">'
    ],
    invalidFormats: {
      invalidEmail: [
        'notanemail',
        '@nodomain.com',
        'spaces in@email.com',
        'missing@domain',
        'test@.com',
        '@invalid@email.com'
      ],
      invalidUrl: [
        'not a url',
        'htp://wrongprotocol.com',
        '://missingprotocol.com',
        'http:/missing-slash.com',
        'https://',
        'ftp://example'
      ],
      invalidPhone: [
        '123',
        'abcdefghij',
        '+1-800-NOT-A-NUMBER',
        '(555) 123-4567-extra',
        '555-123-456'
      ],
      invalidDate: [
        '2023-02-30',
        '2023-13-01',
        '2023-00-15',
        '2023/02/28',
        '01-15-2023',
        'February 30, 2023'
      ]
    },
    boundaryValues: {
      integers: {
        zero: 0,
        negativeOne: -1,
        positiveOne: 1,
        maxInt8: 127,
        minInt8: -128,
        maxInt16: 32767,
        minInt16: -32768,
        maxInt32: 2147483647,
        minInt32: -2147483648,
        maxInt64: '9223372036854775807'
      },
      floats: {
        zero: 0.0,
        smallPositive: 0.0001,
        smallNegative: -0.0001,
        maxFloat: 3.4028234663852886e+38,
        minFloat: -3.4028234663852886e+38,
        infinity: Infinity,
        negativeInfinity: -Infinity,
        notANumber: NaN
      },
      currency: {
        zero: 0.00,
        minAmount: 0.01,
        maxTypical: 999999.99,
        negative: -100.00
      }
    },
    longInputs: {
      veryLongText: 'The quick brown fox jumps over the lazy dog. '.repeat(1000),
      extremelyLongEmail: 'a'.repeat(100) + '@example.com',
      urlWithManyParams: 'https://example.com?' + 'param=' + 'value'.repeat(100),
      pathWithManySegments: '/' + 'segment/'.repeat(100)
    },
    arrayEdgeCases: {
      emptyArray: [],
      singleElement: [1],
      veryLargeArray: Array(10000).fill(0),
      nestedArrays: [[1, [2, [3, [4]]]]],
      sparseArray: { 0: 'a', 1000: 'b', 1000000: 'c' }
    },
    objectEdgeCases: {
      emptyObject: {},
      deeplyNested: { a: { b: { c: { d: { e: { f: 'value' } } } } } },
      manyProperties: Object.fromEntries(Array(1000).fill(null).map((_, i) => [`key${i}`, `value${i}`])),
      prototypePollution: { '__proto__': { 'admin': true } },
      constructorProperties: { constructor: { prototype: {污染: true } } }
    }
  };
}

// Performance Testing Data Generator
function generatePerformanceData(options = {}) {
  const {
    format = 'json',
    recordCount = 1000,
    type = 'users',
    includeLargePayloads = false
  } = options;
  
  const generateRecord = () => ({
    id: randomInt(1, 1000000),
    firstName: randomElement(['John', 'Jane', 'Bob', 'Alice', 'Charlie', 'Diana', 'Edward', 'Fiona', 'George', 'Helen']),
    lastName: randomElement(['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Davis', 'Miller', 'Wilson', 'Moore', 'Taylor']),
    email: `user${randomInt(1, 1000000)}@example.com`,
    phone: `+1 ${randomInt(200, 999)} ${randomInt(200, 999)} ${randomInt(1000, 9999)}`,
    address: `${randomInt(1, 9999)} ${randomElement(['Main', 'Oak', 'Maple', 'Cedar', 'Pine'])} ${randomElement(['Street', 'Avenue', 'Road', 'Drive', 'Lane'])}`,
    city: randomElement(['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Jose']),
    state: randomElement(['NY', 'CA', 'IL', 'TX', 'AZ', 'PA', 'TX', 'CA', 'TX', 'CA']),
    country: 'USA',
    postalCode: String(randomInt(10000, 99999)),
    age: randomInt(18, 100),
    salary: randomInt(30000, 200000),
    isActive: randomElement([true, false]),
    registrationDate: new Date(Date.now() - randomInt(0, 3650) * 24 * 60 * 60 * 1000).toISOString(),
    lastLogin: new Date(Date.now() - randomInt(0, 365) * 24 * 60 * 60 * 1000).toISOString(),
    metadata: {
      deviceType: randomElement(['desktop', 'mobile', 'tablet']),
      browser: randomElement(['Chrome', 'Firefox', 'Safari', 'Edge']),
      os: randomElement(['Windows', 'macOS', 'Linux', 'iOS', 'Android']),
      ipAddress: `${randomInt(1, 255)}.${randomInt(1, 255)}.${randomInt(1, 255)}.${randomInt(1, 255)}`
    },
    tags: Array(randomInt(0, 5)).fill(null).map(() => randomElement(['premium', 'beta', 'test', 'vip', 'new', 'active', 'inactive'])),
    preferences: {
      language: randomElement(['en', 'es', 'fr', 'de', 'zh', 'ja']),
      timezone: randomElement(['America/New_York', 'America/Los_Angeles', 'Europe/London', 'Asia/Tokyo']),
      notifications: {
        email: randomElement([true, false]),
        sms: randomElement([true, false]),
        push: randomElement([true, false])
      }
    }
  });
  
  const records = Array(recordCount).fill(null).map(() => generateRecord());
  
  if (format === 'json') {
    return {
      totalRecords: recordCount,
      generatedAt: new Date().toISOString(),
      data: records
    };
  }
  
  if (format === 'csv') {
    const headers = Object.keys(records[0]);
    let csv = headers.join(',') + '\n';
    
    records.forEach(record => {
      const values = headers.map(h => {
        const val = record[h];
        if (val === null || val === undefined) return '';
        if (typeof val === 'object') return `"${JSON.stringify(val).replace(/"/g, '""')}"`;
        return typeof val === 'string' ? `"${val.replace(/"/g, '""')}"` : val;
      });
      csv += values.join(',') + '\n';
    });
    
    return {
      totalRecords: recordCount,
      generatedAt: new Date().toISOString(),
      content: csv,
      mimeType: 'text/csv'
    };
  }
  
  if (format === 'xml') {
    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<records>\n';
    
    records.forEach(record => {
      xml += '  <record>\n';
      Object.entries(record).forEach(([key, value]) => {
        const xmlKey = key.replace(/([A-Z])/g, '_$1').toLowerCase();
        if (typeof value === 'object') {
          xml += `    <${xmlKey}>${JSON.stringify(value)}</${xmlKey}>\n`;
        } else {
          xml += `    <${xmlKey}>${value !== null && value !== undefined ? String(value) : ''}</${xmlKey}>\n`;
        }
      });
      xml += '  </record>\n';
    });
    
    xml += '</records>';
    
    return {
      totalRecords: recordCount,
      generatedAt: new Date().toISOString(),
      content: xml,
      mimeType: 'application/xml'
    };
  }
  
  return records;
}

// Generate JMeter-compatible data
function generateJMeterData(options = {}) {
  const {
    count = 100,
    format = 'csv'
  } = options;
  
  const headers = ['username', 'password', 'email', 'firstName', 'lastName', 'age', 'city', 'country'];
  const data = [];
  
  for (let i = 0; i < count; i++) {
    data.push({
      username: `user${randomInt(1, 10000)}`,
      password: `pass${randomInt(1000, 9999)}`,
      email: `user${randomInt(1, 10000)}@test.com`,
      firstName: randomElement(['John', 'Jane', 'Bob', 'Alice']),
      lastName: randomElement(['Smith', 'Johnson', 'Williams', 'Brown']),
      age: randomInt(18, 80),
      city: randomElement(['New York', 'London', 'Tokyo', 'Paris']),
      country: randomElement(['USA', 'UK', 'Japan', 'France'])
    });
  }
  
  if (format === 'csv') {
    return {
      filename: 'jmeter_test_data.csv',
      content: headers.join(',') + '\n' + data.map(row => headers.map(h => row[h]).join(',')).join('\n'),
      headers,
      rowCount: count
    };
  }
  
  return { headers, data, rowCount: count };
}

// Generate Locust-compatible data
function generateLocustData(options = {}) {
  const {
    count = 100
  } = options;
  
  const users = [];
  for (let i = 0; i < count; i++) {
    users.push({
      user_id: i + 1,
      username: `locust_user_${randomInt(1000, 9999)}`,
      email: `locust${i + 1}@test.com`,
      token: 'token_' + Math.random().toString(36).substring(7),
      api_key: Math.random().toString(36).substring(2) + Math.random().toString(36).substring(2)
    });
  }
  
  return {
    users,
    totalCount: count,
    format: 'JSON array for Locust'
  };
}

// Generate Gatling-compatible data
function generateGatlingData(options = {}) {
  const {
    count = 100
  } = options;
  
  const feeders = [];
  for (let i = 0; i < count; i++) {
    feeders.push({
      username: `gatling_user_${randomInt(1000, 9999)}`,
      password: 'testPass123',
      accountId: randomInt(10000, 99999)
    });
  }
  
  return {
    feeders,
    totalCount: count,
    format: 'CSV for Gatling feeder'
  };
}

// Generate LoadRunner-compatible data
function generateLoadRunnerData(options = {}) {
  const {
    count = 100
  } = options;
  
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      user_id: `LR_${randomInt(1000, 9999)}`,
      session_token: Math.random().toString(36).substring(2, 34),
      transaction_id: `TXN_${Date.now()}_${i}`
    });
  }
  
  return {
    data,
    totalCount: count,
    format: 'JSON for LoadRunner'
  };
}

export {
  generateEdgeCases,
  generatePerformanceData,
  generateJMeterData,
  generateLocustData,
  generateGatlingData,
  generateLoadRunnerData
};
