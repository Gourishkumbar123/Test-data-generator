// API Payload Generator Service

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateRandomString(length = 10) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

// Generate JSON payload
function generateJsonPayload(options = {}) {
  const {
    type = 'user',
    depth = 3,
    arraySize = 3,
    includeNested = true,
    includeArrays = true
  } = options;
  
  const generators = {
    user: () => ({
      id: randomInt(1, 10000),
      firstName: randomElement(['John', 'Jane', 'Bob', 'Alice', 'Charlie', 'Diana']),
      lastName: randomElement(['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Davis']),
      email: `user${randomInt(1, 1000)}@example.com`,
      age: randomInt(18, 80),
      isActive: randomElement([true, false]),
      role: randomElement(['admin', 'user', 'moderator', 'guest']),
      createdAt: new Date(Date.now() - randomInt(0, 365) * 24 * 60 * 60 * 1000).toISOString()
    }),
    product: () => ({
      id: randomInt(1, 10000),
      name: `${randomElement(['Premium', 'Standard', 'Basic', 'Professional'])} ${randomElement(['Widget', 'Gadget', 'Device', 'Tool'])}`,
      sku: `SKU-${randomInt(10000, 99999)}`,
      price: (Math.random() * 1000).toFixed(2),
      category: randomElement(['Electronics', 'Clothing', 'Food', 'Books', 'Toys']),
      inStock: randomElement([true, false]),
      quantity: randomInt(0, 500)
    }),
    order: () => ({
      orderId: `ORD-${randomInt(100000, 999999)}`,
      customerId: randomInt(1, 10000),
      items: Array(randomInt(1, 5)).fill(null).map(() => ({
        productId: randomInt(1, 1000),
        quantity: randomInt(1, 10),
        price: (Math.random() * 500).toFixed(2)
      })),
      totalAmount: (Math.random() * 5000).toFixed(2),
      status: randomElement(['pending', 'processing', 'shipped', 'delivered']),
      orderDate: new Date(Date.now() - randomInt(0, 90) * 24 * 60 * 60 * 1000).toISOString()
    }),
    transaction: () => ({
      transactionId: `TXN-${Date.now()}-${randomInt(1000, 9999)}`,
      amount: (Math.random() * 10000).toFixed(2),
      currency: randomElement(['USD', 'EUR', 'GBP', 'JPY', 'INR']),
      type: randomElement(['credit', 'debit']),
      status: randomElement(['success', 'pending', 'failed']),
      timestamp: new Date().toISOString()
    })
  };
  
  let payload = generators[type] ? generators[type]() : generators.user();
  
  // Add nested objects
  if (includeNested && depth > 0) {
    payload.metadata = {
      createdBy: 'system',
      version: '1.0',
      tags: Array(randomInt(2, 5)).fill(null).map(() => randomElement(['test', 'demo', 'sample', 'qa', 'dev']))
    };
    
    if (depth > 1) {
      payload.nested = {
        level1: {
          level2: {
            level3: {
              value: randomInt(1, 1000),
              text: 'Deeply nested test data'
            }
          }
        }
      };
    }
  }
  
  // Add arrays
  if (includeArrays) {
    payload.items = Array(arraySize).fill(null).map(() => ({
      id: randomInt(1, 1000),
      name: `Item ${randomInt(1, 100)}`,
      value: (Math.random() * 100).toFixed(2)
    }));
  }
  
  return payload;
}

// Generate large JSON payload
function generateLargeJsonPayload(options = {}) {
  const {
    recordCount = 100,
    type = 'user'
  } = options;
  
  const records = Array(recordCount).fill(null).map((_, i) => ({
    id: i + 1,
    ...generateJsonPayload({ type, depth: 1, includeNested: false, includeArrays: false })
  }));
  
  return {
    totalRecords: recordCount,
    data: records,
    pagination: {
      page: 1,
      pageSize: recordCount,
      totalPages: 1
    },
    generatedAt: new Date().toISOString()
  };
}

// Generate XML payload
function generateXmlPayload(options = {}) {
  const {
    type = 'user',
    count = 1
  } = options;
  
  const generators = {
    user: (id) => `<user id="${id}">
  <firstName>${randomElement(['John', 'Jane', 'Bob', 'Alice'])}</firstName>
  <lastName>${randomElement(['Smith', 'Johnson', 'Williams', 'Brown'])}</lastName>
  <email>user${id}@example.com</email>
  <age>${randomInt(18, 80)}</age>
  <isActive>${randomElement(['true', 'false'])}</isActive>
</user>`,
    product: (id) => `<product id="${id}">
  <name>${randomElement(['Widget', 'Gadget', 'Device'])}</name>
  <sku>SKU-${randomInt(10000, 99999)}</sku>
  <price>${(Math.random() * 1000).toFixed(2)}</price>
  <inStock>${randomElement(['true', 'false'])}</inStock>
</product>`,
    order: (id) => `<order id="${id}">
  <orderId>ORD-${randomInt(100000, 999999)}</orderId>
  <customerId>${randomInt(1, 1000)}</customerId>
  <totalAmount>${(Math.random() * 5000).toFixed(2)}</totalAmount>
  <status>${randomElement(['pending', 'processing', 'shipped'])}</status>
</order>`
  };
  
  const generator = generators[type] || generators.user;
  const xmlItems = Array(count).fill(null).map((_, i) => generator(randomInt(1, 10000)));
  
  return `<?xml version="1.0" encoding="UTF-8"?>
<${type}List count="${count}">
${xmlItems.join('\n')}
</${type}List>`;
}

// Generate GraphQL request
function generateGraphQLRequest(options = {}) {
  const {
    operationType = 'query',
    includeVariables = true
  } = options;
  
  const queries = {
    query: `query GetUsers($limit: Int, $offset: Int) {
  users(limit: $limit, offset: $offset) {
    id
    firstName
    lastName
    email
    age
    isActive
    role
    createdAt
    orders {
      orderId
      totalAmount
      status
    }
  }
  totalCount
}`,
    mutation: `mutation CreateUser($input: UserInput!) {
  createUser(input: $input) {
    id
    firstName
    lastName
    email
    createdAt
  }
}`,
    subscription: `subscription OnUserCreated {
  userCreated {
    id
    firstName
    lastName
    email
  }
}`
  };
  
  const variables = {
    query: { limit: 10, offset: 0 },
    mutation: {
      input: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        age: 30,
        role: 'user'
      }
    },
    subscription: {}
  };
  
  return {
    query: queries[operationType] || queries.query,
    variables: includeVariables ? variables[operationType] : undefined,
    operationName: operationType === 'query' ? 'GetUsers' : operationType === 'mutation' ? 'CreateUser' : 'OnUserCreated'
  };
}

// Generate SOAP request
function generateSoapRequest(options = {}) {
  const {
    service = 'UserService',
    action = 'GetUser'
  } = options;
  
  return `<?xml version="1.0" encoding="UTF-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <soap:Header>
    <AuthHeader xmlns="http://example.com/auth">
      <Username>testuser</Username>
      <Password>testpass123</Password>
    </AuthHeader>
  </soap:Header>
  <soap:Body>
    <GetUserRequest xmlns="http://example.com/${service.toLowerCase()}">
      <UserId>${randomInt(1, 10000)}</UserId>
      <IncludeDetails>true</IncludeDetails>
    </GetUserRequest>
  </soap:Body>
</soap:Envelope>`;
}

// Generate REST API request/response examples
function generateRestApiExamples(options = {}) {
  const {
    method = 'GET',
    endpoint = '/api/users'
  } = options;
  
  const methods = {
    GET: {
      request: null,
      response: generateJsonPayload({ type: 'user' }),
      responseHeaders: {
        'Content-Type': 'application/json',
        'X-Total-Count': '100',
        'X-Page': '1'
      }
    },
    POST: {
      request: generateJsonPayload({ type: 'user' }),
      response: {
        ...generateJsonPayload({ type: 'user' }),
        id: randomInt(10001, 99999),
        createdAt: new Date().toISOString()
      },
      responseHeaders: {
        'Content-Type': 'application/json',
        'Location': `/api/users/${randomInt(10001, 99999)}`
      }
    },
    PUT: {
      request: generateJsonPayload({ type: 'user' }),
      response: generateJsonPayload({ type: 'user' }),
      responseHeaders: { 'Content-Type': 'application/json' }
    },
    DELETE: {
      request: null,
      response: { success: true, message: 'Resource deleted successfully' },
      responseHeaders: {}
    }
  };
  
  return {
    method,
    endpoint,
    description: `${method} request example for ${endpoint}`,
    ...(methods[method] || methods.GET)
  };
}

// Generate invalid payloads for negative testing
function generateInvalidPayloads() {
  return {
    emptyObject: {},
    emptyArray: [],
    nullValue: null,
    undefinedValue: undefined,
    invalidEmail: { email: 'not-an-email' },
    negativeAge: { age: -5 },
    tooLargeNumber: { value: 999999999999999 },
    specialCharacters: { name: '<script>alert("xss")</script>' },
    sqlInjection: { input: "'; DROP TABLE users; --" },
    missingRequired: { firstName: 'John' },
    wrongType: { age: 'thirty' },
    arrayInsteadOfObject: [{ id: 1 }],
    objectInsteadOfArray: { 0: 'item' },
    veryDeepNesting: JSON.parse('{"a":{"b":{"c":{"d":{"e":{"f":{"g":"value"}}}}}}}'),
    unicodeCharacters: { name: '日本語 中文 한국어 العربية' },
    emoji: { emoji: '🎉🎊🚀💻🧪' },
    extremelyLongString: { longString: 'a'.repeat(100000) }
  };
}

// Generate edge case payloads
function generateEdgeCasePayloads() {
  return {
    maximumLengthStrings: {
      username: 'a'.repeat(255),
      email: 'a'.repeat(100) + '@' + 'b'.repeat(100) + '.com',
      bio: 'a'.repeat(5000)
    },
    minimumLengthStrings: {
      username: 'a',
      email: 'a@b.c',
      bio: ''
    },
    boundaryValues: {
      age: [0, 1, 17, 18, 19, 99, 100, 101],
      price: [0, 0.01, 999999.99, 1000000],
      quantity: [-1, 0, 1, 2147483647, 2147483648]
    },
    specialCharacters: {
      html: '<div class="test">Content</div>',
      json: '{"key":"value"}',
      xml: '<?xml version="1.0"?><root/>',
      url: 'https://example.com?param1=value1&param2=value2',
      path: '/api/users/123/profile/images',
      email: 'user+tag@subdomain.example.co.uk'
    },
    dateEdgeCases: {
      minDate: '1970-01-01T00:00:00Z',
      maxDate: '9999-12-31T23:59:59Z',
      leapYear: '2024-02-29',
      invalidDate: '2023-02-30',
      timezone: '2024-01-15T12:00:00+05:30'
    }
  };
}

export {
  generateJsonPayload,
  generateLargeJsonPayload,
  generateXmlPayload,
  generateGraphQLRequest,
  generateSoapRequest,
  generateRestApiExamples,
  generateInvalidPayloads,
  generateEdgeCasePayloads
};
