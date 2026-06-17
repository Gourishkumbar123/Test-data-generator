// Database Test Data Generator Service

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

// Table schemas for different databases
const tableSchemas = {
  users: {
    columns: [
      { name: 'id', type: 'INT', primary: true, autoIncrement: true },
      { name: 'username', type: 'VARCHAR(50)', nullable: false },
      { name: 'email', type: 'VARCHAR(100)', nullable: false, unique: true },
      { name: 'password_hash', type: 'VARCHAR(255)', nullable: false },
      { name: 'first_name', type: 'VARCHAR(50)' },
      { name: 'last_name', type: 'VARCHAR(50)' },
      { name: 'gender', type: 'ENUM("M","F","O")' },
      { name: 'date_of_birth', type: 'DATE' },
      { name: 'phone', type: 'VARCHAR(20)' },
      { name: 'address', type: 'TEXT' },
      { name: 'city', type: 'VARCHAR(100)' },
      { name: 'state', type: 'VARCHAR(100)' },
      { name: 'country', type: 'VARCHAR(100)', default: "'USA'" },
      { name: 'postal_code', type: 'VARCHAR(20)' },
      { name: 'is_active', type: 'BOOLEAN', default: true },
      { name: 'is_verified', type: 'BOOLEAN', default: false },
      { name: 'created_at', type: 'TIMESTAMP', default: 'CURRENT_TIMESTAMP' },
      { name: 'updated_at', type: 'TIMESTAMP' },
      { name: 'last_login', type: 'TIMESTAMP' }
    ]
  },
  products: {
    columns: [
      { name: 'id', type: 'INT', primary: true, autoIncrement: true },
      { name: 'sku', type: 'VARCHAR(50)', nullable: false, unique: true },
      { name: 'name', type: 'VARCHAR(200)', nullable: false },
      { name: 'description', type: 'TEXT' },
      { name: 'category_id', type: 'INT', foreignKey: 'categories(id)' },
      { name: 'price', type: 'DECIMAL(10,2)', nullable: false },
      { name: 'cost', type: 'DECIMAL(10,2)' },
      { name: 'stock_quantity', type: 'INT', default: 0 },
      { name: 'reorder_level', type: 'INT', default: 10 },
      { name: 'is_active', type: 'BOOLEAN', default: true },
      { name: 'weight', type: 'DECIMAL(8,2)' },
      { name: 'dimensions', type: 'VARCHAR(50)' },
      { name: 'created_at', type: 'TIMESTAMP', default: 'CURRENT_TIMESTAMP' },
      { name: 'updated_at', type: 'TIMESTAMP' }
    ]
  },
  orders: {
    columns: [
      { name: 'id', type: 'INT', primary: true, autoIncrement: true },
      { name: 'order_number', type: 'VARCHAR(50)', nullable: false, unique: true },
      { name: 'customer_id', type: 'INT', nullable: false, foreignKey: 'customers(id)' },
      { name: 'order_date', type: 'DATETIME', nullable: false },
      { name: 'shipping_address', type: 'TEXT' },
      { name: 'billing_address', type: 'TEXT' },
      { name: 'subtotal', type: 'DECIMAL(10,2)', nullable: false },
      { name: 'tax_amount', type: 'DECIMAL(10,2)', default: 0 },
      { name: 'shipping_cost', type: 'DECIMAL(10,2)', default: 0 },
      { name: 'total_amount', type: 'DECIMAL(10,2)', nullable: false },
      { name: 'discount_amount', type: 'DECIMAL(10,2)', default: 0 },
      { name: 'payment_method', type: 'VARCHAR(50)' },
      { name: 'payment_status', type: 'ENUM("pending","paid","failed","refunded")', default: "'pending'" },
      { name: 'order_status', type: 'ENUM("pending","processing","shipped","delivered","cancelled")', default: "'pending'" },
      { name: 'tracking_number', type: 'VARCHAR(100)' },
      { name: 'notes', type: 'TEXT' },
      { name: 'created_at', type: 'TIMESTAMP', default: 'CURRENT_TIMESTAMP' },
      { name: 'updated_at', type: 'TIMESTAMP' }
    ]
  },
  employees: {
    columns: [
      { name: 'id', type: 'INT', primary: true, autoIncrement: true },
      { name: 'employee_id', type: 'VARCHAR(20)', nullable: false, unique: true },
      { name: 'first_name', type: 'VARCHAR(50)', nullable: false },
      { name: 'last_name', type: 'VARCHAR(50)', nullable: false },
      { name: 'email', type: 'VARCHAR(100)', nullable: false, unique: true },
      { name: 'phone', type: 'VARCHAR(20)' },
      { name: 'department_id', type: 'INT', foreignKey: 'departments(id)' },
      { name: 'designation', type: 'VARCHAR(100)' },
      { name: 'manager_id', type: 'INT', foreignKey: 'employees(id)' },
      { name: 'hire_date', type: 'DATE', nullable: false },
      { name: 'salary', type: 'DECIMAL(12,2)' },
      { name: 'is_active', type: 'BOOLEAN', default: true },
      { name: 'address', type: 'TEXT' },
      { name: 'date_of_birth', type: 'DATE' },
      { name: 'created_at', type: 'TIMESTAMP', default: 'CURRENT_TIMESTAMP' },
      { name: 'updated_at', type: 'TIMESTAMP' }
    ]
  },
  transactions: {
    columns: [
      { name: 'id', type: 'INT', primary: true, autoIncrement: true },
      { name: 'transaction_id', type: 'VARCHAR(50)', nullable: false, unique: true },
      { name: 'order_id', type: 'INT', nullable: false, foreignKey: 'orders(id)' },
      { name: 'customer_id', type: 'INT', nullable: false, foreignKey: 'customers(id)' },
      { name: 'amount', type: 'DECIMAL(12,2)', nullable: false },
      { name: 'currency', type: 'VARCHAR(3)', default: "'USD'" },
      { name: 'payment_method', type: 'VARCHAR(50)' },
      { name: 'card_last_four', type: 'VARCHAR(4)' },
      { name: 'card_type', type: 'VARCHAR(20)' },
      { name: 'transaction_type', type: 'ENUM("credit","debit")', nullable: false },
      { name: 'status', type: 'ENUM("pending","success","failed","refunded")', default: "'pending'" },
      { name: 'gateway_response', type: 'TEXT' },
      { name: 'transaction_date', type: 'DATETIME', nullable: false },
      { name: 'created_at', type: 'TIMESTAMP', default: 'CURRENT_TIMESTAMP' }
    ]
  },
  inventory: {
    columns: [
      { name: 'id', type: 'INT', primary: true, autoIncrement: true },
      { name: 'product_id', type: 'INT', nullable: false, foreignKey: 'products(id)' },
      { name: 'warehouse_id', type: 'INT', nullable: false, foreignKey: 'warehouses(id)' },
      { name: 'quantity_on_hand', type: 'INT', default: 0 },
      { name: 'quantity_reserved', type: 'INT', default: 0 },
      { name: 'quantity_available', type: 'INT', default: 0 },
      { name: 'reorder_point', type: 'INT', default: 10 },
      { name: 'last_stock_check', type: 'DATETIME' },
      { name: 'created_at', type: 'TIMESTAMP', default: 'CURRENT_TIMESTAMP' },
      { name: 'updated_at', type: 'TIMESTAMP' }
    ]
  }
};

// Generate CREATE TABLE statement
function generateCreateTable(tableName, schema, database = 'mysql') {
  const columnDefs = schema.columns.map(col => {
    let def = `  ${col.name} ${col.type}`;
    
    if (col.autoIncrement) {
      if (database === 'postgresql') {
        def += ' GENERATED ALWAYS AS IDENTITY';
      } else if (database === 'sqlserver') {
        def += ' IDENTITY(1,1)';
      } else {
        def += ' AUTO_INCREMENT';
      }
    }
    
    if (!col.nullable && !col.primary && !col.autoIncrement) {
      def += ' NOT NULL';
    }
    
    if (col.unique && !col.primary) {
      def += ' UNIQUE';
    }
    
    if (col.default) {
      def += ` DEFAULT ${col.default}`;
    }
    
    if (col.foreignKey) {
      def += ` REFERENCES ${col.foreignKey}`;
    }
    
    return def;
  });
  
  // Add primary key constraint
  const primaryKeys = schema.columns.filter(c => c.primary);
  if (primaryKeys.length > 0) {
    columnDefs.push(`  PRIMARY KEY (${primaryKeys.map(c => c.name).join(', ')})`);
  }
  
  let sql = `CREATE TABLE ${tableName} (\n${columnDefs.join(',\n')}\n`;
  
  // Add foreign key constraints
  const foreignKeys = schema.columns.filter(c => c.foreignKey);
  if (foreignKeys.length > 0) {
    const fkConstraints = foreignKeys.map(fk => {
      return `  FOREIGN KEY (${fk.name}) REFERENCES ${fk.foreignKey}`;
    });
    sql += `,\n${fkConstraints.join(',\n')}`;
  }
  
  sql += '\n)';
  
  if (database === 'postgresql') {
    sql += ';';
  } else if (database === 'sqlserver') {
    sql += ';';
  } else if (database === 'oracle') {
    sql = sql.replace(/AUTO_INCREMENT/g, '');
    sql += ';';
  }
  
  return sql;
}

// Generate INSERT statement
function generateInsertStatement(tableName, schema, database = 'mysql') {
  const columns = schema.columns.filter(c => !c.autoIncrement && !(c.default || '').toString().includes('CURRENT_TIMESTAMP'));
  const columnNames = columns.map(c => c.name).join(', ');
  
  const sampleValues = columns.map(col => {
    return generateSampleValue(col, database);
  });
  
  const values = sampleValues.join(', ');
  
  if (database === 'postgresql') {
    return `INSERT INTO ${tableName} (${columnNames}) VALUES (${values});`;
  }
  
  return `INSERT INTO ${tableName} (${columnNames}) VALUES (${values});`;
}

// Generate UPDATE statement
function generateUpdateStatement(tableName, schema, database = 'mysql') {
  const updateColumns = schema.columns.filter(c => !c.primary && !c.autoIncrement && !(c.default || '').toString().includes('CURRENT_TIMESTAMP'));
  const setClause = updateColumns.slice(0, 3).map(col => {
    return `${col.name} = ${generateSampleValue(col, database)}`;
  }).join(', ');
  
  return `UPDATE ${tableName} SET ${setClause} WHERE ${schema.columns.find(c => c.primary)?.name || 'id'} = 1;`;
}

// Generate DELETE statement
function generateDeleteStatement(tableName, schema, database = 'mysql') {
  return `DELETE FROM ${tableName} WHERE ${schema.columns.find(c => c.primary)?.name || 'id'} = 1;`;
}

// Generate sample values for columns
function generateSampleValue(column, database) {
  const quoteChar = (database === 'postgresql' || database === 'sqlserver') ? "'" : "'";
  const escapeQuote = (s) => s.replace(/'/g, "''");
  
  const firstNames = ['John', 'Jane', 'Bob', 'Alice', 'Charlie', 'Diana', 'Edward', 'Fiona', 'George', 'Helen'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Davis', 'Miller', 'Wilson', 'Moore', 'Taylor'];
  const statuses = ['active', 'pending', 'completed', 'cancelled'];
  
  const typeStr = column.type || '';
  
  if (typeStr.includes('INT') || typeStr.includes('DECIMAL')) {
    if (column.name.includes('price') || column.name.includes('cost') || column.name.includes('amount') || column.name.includes('salary')) {
      return (Math.random() * 1000).toFixed(2);
    }
    if (column.name.includes('quantity') || column.name.includes('stock')) {
      return randomInt(0, 500);
    }
    if (column.name.includes('age')) {
      return randomInt(18, 80);
    }
    if (column.name.includes('year')) {
      return randomInt(1990, 2024);
    }
    return randomInt(1, 1000);
  }
  
  if (typeStr.includes('VARCHAR') || typeStr.includes('TEXT')) {
    if (column.name.includes('email')) {
      return `${quoteChar}user${randomInt(1, 10000)}@example.com${quoteChar}`;
    }
    if (column.name.includes('name')) {
      if (column.name.includes('first')) {
        return `${quoteChar}${escapeQuote(randomElement(firstNames))}${quoteChar}`;
      }
      if (column.name.includes('last')) {
        return `${quoteChar}${escapeQuote(randomElement(lastNames))}${quoteChar}`;
      }
      return `${quoteChar}${escapeQuote(randomElement(firstNames) + ' ' + randomElement(lastNames))}${quoteChar}`;
    }
    if (column.name.includes('phone') || column.name.includes('mobile')) {
      return `${quoteChar}+1 ${randomInt(200, 999)} ${randomInt(200, 999)} ${randomInt(1000, 9999)}${quoteChar}`;
    }
    if (column.name.includes('address')) {
      return `${quoteChar}${randomInt(1, 999)} ${randomElement(['Main', 'Oak', 'Maple', 'Cedar', 'Pine'])} ${randomElement(['Street', 'Avenue', 'Road', 'Drive', 'Lane'])}${quoteChar}`;
    }
    if (column.name.includes('city')) {
      return `${quoteChar}${randomElement(['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix'])}${quoteChar}`;
    }
    if (column.name.includes('state')) {
      return `${quoteChar}${randomElement(['NY', 'CA', 'IL', 'TX', 'AZ'])}${quoteChar}`;
    }
    if (column.name.includes('country')) {
      return `${quoteChar}USA${quoteChar}`;
    }
    if (column.name.includes('postal') || column.name.includes('zip')) {
      return `${quoteChar}${randomInt(10000, 99999)}${quoteChar}`;
    }
    if (column.name.includes('password')) {
      return `${quoteChar}${escapeQuote('$2b$10$randomhashvalue')}${quoteChar}`;
    }
    if (column.name.includes('sku')) {
      return `${quoteChar}SKU-${randomInt(10000, 99999)}${quoteChar}`;
    }
    if (column.name.includes('description')) {
      return `${quoteChar}${escapeQuote('Sample product description for testing purposes.')}${quoteChar}`;
    }
    if (column.name.includes('status')) {
      return `${quoteChar}${escapeQuote(randomElement(statuses))}${quoteChar}`;
    }
    if (column.name.includes('tracking')) {
      return `${quoteChar}TRK${randomInt(1000000000, 9999999999)}${quoteChar}`;
    }
    if (column.name.includes('id') && column.name !== 'id') {
      return `${quoteChar}${randomElement(['E', 'T', 'O', 'P'])}${randomInt(10000, 99999)}${quoteChar}`;
    }
    if (column.name.includes('notes')) {
      return `${quoteChar}${escapeQuote('Test order notes')}${quoteChar}`;
    }
    return `${quoteChar}sample_${randomInt(1, 1000)}${quoteChar}`;
  }
  
  if (typeStr.includes('DATE') || typeStr.includes('DATETIME') || typeStr.includes('TIMESTAMP')) {
    const date = new Date(Date.now() - randomInt(0, 365 * 2) * 24 * 60 * 60 * 1000);
    if (database === 'postgresql') {
      return `${quoteChar}${date.toISOString()}${quoteChar}`;
    }
    return `${quoteChar}${date.toISOString().split('T')[0]}${quoteChar}`;
  }
  
  if (typeStr.includes('BOOLEAN')) {
    return randomElement(['TRUE', 'FALSE', '1', '0']);
  }
  
  if (typeStr.includes('ENUM')) {
    const enumValues = typeStr.match(/ENUM\((.*?)\)/)?.[1] || '';
    const values = enumValues.split(',').map(v => v.trim().replace(/'/g, ''));
    return `${quoteChar}${escapeQuote(randomElement(values))}${quoteChar}`;
  }
  
  return `${quoteChar}value${quoteChar}`;
}

// Generate bulk INSERT statements
function generateBulkInsert(tableName, schema, count, database = 'mysql') {
  const statements = [];
  const columns = schema.columns.filter(c => !c.autoIncrement && !(c.default || '').toString().includes('CURRENT_TIMESTAMP'));
  const columnNames = columns.map(c => c.name).join(', ');
  
  const batchSize = 100;
  for (let batch = 0; batch < Math.ceil(count / batchSize); batch++) {
    const batchRecords = Math.min(batchSize, count - batch * batchSize);
    const values = [];
    
    for (let i = 0; i < batchRecords; i++) {
      const recordValues = columns.map(col => generateSampleValue(col, database));
      values.push(`(${recordValues.join(', ')})`);
    }
    
    let sql = `INSERT INTO ${tableName} (${columnNames}) VALUES \n${values.join(',\n')}`;
    if (database !== 'postgresql') {
      sql += ';';
    }
    statements.push(sql);
  }
  
  return {
    totalRecords: count,
    batches: statements.length,
    statements
  };
}

// Generate test data for specific database
function generateDatabaseTestData(options = {}) {
  const {
    database = 'mysql',
    table = 'users',
    count = 100,
    format = 'insert'
  } = options;
  
  const schema = tableSchemas[table] || tableSchemas.users;
  
  if (format === 'insert') {
    return generateBulkInsert(table, schema, count, database);
  }
  
  if (format === 'create') {
    return generateCreateTable(table, schema, database);
  }
  
  if (format === 'update') {
    return generateUpdateStatement(table, schema, database);
  }
  
  if (format === 'delete') {
    return generateDeleteStatement(table, schema, database);
  }
  
  if (format === 'mixed') {
    return {
      createTable: generateCreateTable(table, schema, database),
      insertStatements: generateBulkInsert(table, schema, count, database),
      updateStatement: generateUpdateStatement(table, schema, database),
      deleteStatement: generateDeleteStatement(table, schema, database)
    };
  }
  
  return generateBulkInsert(table, schema, count, database);
}

export {
  generateCreateTable,
  generateInsertStatement,
  generateUpdateStatement,
  generateDeleteStatement,
  generateBulkInsert,
  generateDatabaseTestData,
  tableSchemas
};
