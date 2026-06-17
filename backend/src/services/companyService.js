// Company & Employee Data Generator Service

const departments = [
  'Engineering', 'Product', 'Design', 'Marketing', 'Sales', 'Customer Success',
  'Human Resources', 'Finance', 'Legal', 'Operations', 'Quality Assurance',
  'Research and Development', 'Information Technology', 'Supply Chain', 'Procurement',
  'Business Development', 'Strategy', 'Analytics', 'Content', 'Creative'
];

const designations = {
  'Engineering': ['Software Engineer', 'Senior Software Engineer', 'Staff Engineer', 'Principal Engineer', 'Engineering Manager', 'VP of Engineering', 'CTO', 'Junior Developer', 'Associate Engineer', 'Tech Lead', 'Architect', 'DevOps Engineer', 'QA Engineer', 'SDET'],
  'Product': ['Product Manager', 'Senior Product Manager', 'Associate Product Manager', 'Director of Product', 'VP of Product', 'Chief Product Officer', 'Product Owner', 'Product Analyst', 'Product Designer'],
  'Design': ['UX Designer', 'UI Designer', 'Product Designer', 'Senior Designer', 'Design Lead', 'Design Director', 'VP of Design', 'Creative Director', 'UX Researcher', 'Visual Designer', 'Interaction Designer', 'Design Systems Lead'],
  'Marketing': ['Marketing Manager', 'Digital Marketing Specialist', 'Content Marketing Manager', 'SEO Specialist', 'Social Media Manager', 'Brand Manager', 'Marketing Director', 'VP of Marketing', 'CMO', 'Growth Hacker', 'Marketing Analyst', 'Email Marketing Specialist'],
  'Sales': ['Sales Representative', 'Account Executive', 'Sales Manager', 'Business Development Representative', 'Sales Director', 'VP of Sales', 'Chief Revenue Officer', 'Sales Operations Manager', 'Enterprise Account Executive', 'Regional Sales Manager', 'Inside Sales Representative'],
  'Customer Success': ['Customer Success Manager', 'Senior CSM', 'Customer Support Specialist', 'Support Engineer', 'VP of Customer Success', 'Account Manager', 'Onboarding Specialist', 'Customer Experience Manager'],
  'Human Resources': ['HR Manager', 'HR Business Partner', 'Recruiter', 'Senior Recruiter', 'HR Director', 'VP of People', 'Chief People Officer', 'Talent Acquisition Manager', 'HR Coordinator', 'Compensation Analyst', 'Learning and Development Manager'],
  'Finance': ['Financial Analyst', 'Senior Accountant', 'Finance Manager', 'Controller', 'CFO', 'VP of Finance', 'Treasurer', 'Auditor', 'Tax Specialist', 'Budget Analyst', 'Accounts Payable Specialist', 'Accounts Receivable Specialist'],
  'Legal': ['Legal Counsel', 'Senior Legal Counsel', 'General Counsel', 'Paralegal', 'Contract Manager', 'Compliance Officer', 'Privacy Officer', 'IP Counsel'],
  'Operations': ['Operations Manager', 'Operations Director', 'VP of Operations', 'COO', 'Project Manager', 'Program Manager', 'Scrum Master', 'Business Analyst', 'Process Improvement Manager'],
  'Quality Assurance': ['QA Engineer', 'Senior QA Engineer', 'QA Lead', 'QA Manager', 'Test Automation Engineer', 'SDET', 'Quality Analyst', 'Performance Test Engineer', 'Security Test Engineer'],
  'Research and Development': ['Research Scientist', 'R&D Engineer', 'Innovation Lead', 'Chief Scientist', 'Applied Scientist', 'Machine Learning Engineer', 'Data Scientist', 'Research Director'],
  'Information Technology': ['IT Specialist', 'IT Manager', 'System Administrator', 'Network Engineer', 'Security Engineer', 'IT Director', 'VP of IT', 'CIO', 'Help Desk Technician', 'Database Administrator'],
  'Supply Chain': ['Supply Chain Manager', 'Logistics Manager', 'Procurement Specialist', 'Sourcing Manager', 'Warehouse Manager', 'Supply Chain Analyst', 'VP of Supply Chain'],
  'Procurement': ['Procurement Manager', 'Purchasing Manager', 'Procurement Specialist', 'Vendor Manager', 'Sourcing Director', 'Chief Procurement Officer'],
  'Business Development': ['Business Development Manager', 'BD Director', 'Partnership Manager', 'Strategic Partnerships Lead', 'Corporate Development Manager'],
  'Strategy': ['Strategy Manager', 'Strategic Planning Analyst', 'Chief Strategy Officer', 'Corporate Development Analyst', 'Business Strategy Director'],
  'Analytics': ['Data Analyst', 'Senior Data Analyst', 'Analytics Manager', 'Business Intelligence Analyst', 'Data Engineer', 'BI Manager', 'Director of Analytics'],
  'Content': ['Content Writer', 'Senior Content Writer', 'Content Strategist', 'Content Manager', 'Editor', 'Copywriter', 'Technical Writer', 'Content Director'],
  'Creative': ['Creative Director', 'Copywriter', 'Art Director', 'Creative Strategist', 'Brand Designer', 'Motion Designer', 'Video Producer']
};

const companyNames = [
  'TechCorp Solutions', 'InnovateTech Inc', 'Digital Dynamics', 'CloudFirst Systems',
  'DataDriven Enterprises', 'Smart Solutions Ltd', 'NextGen Software', 'FutureTech Labs',
  'Quantum Computing Co', 'CyberSecure Technologies', 'Agile Innovations', 'DevOps Masters',
  'TestAutomation Pro', 'QualityFirst Systems', 'BugFree Software', 'ReliableCode Inc',
  'Performance Plus', 'LoadTest Masters', 'SecurityFirst Corp', 'MobileFirst Technologies',
  'AI Ventures', 'BlockChain Solutions', 'IoT Pioneers', 'CloudNative Systems',
  'ScalableTech', 'Enterprise Plus', 'StartupHub', 'Innovation Labs', 'Digital First',
  'TechVision Corp', 'CodeCraft Studios', 'BuildRight Software', 'LaunchPad Tech'
];

const reportingManagers = [
  'John Smith', 'Sarah Johnson', 'Michael Chen', 'Emily Davis', 'Robert Wilson',
  'Jennifer Brown', 'David Lee', 'Lisa Anderson', 'James Taylor', 'Maria Garcia'
];

function randomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateEmployeeId() {
  const prefixes = ['EMP', 'E', 'TX', 'TC', 'QA', 'DEV', 'MGR', 'HR', 'FN', 'OP'];
  const prefix = randomElement(prefixes);
  const number = String(randomInt(10000, 99999));
  return `${prefix}-${number}`;
}

function generateDepartment() {
  return randomElement(departments);
}

function generateDesignation(department) {
  if (department && designations[department]) {
    return randomElement(designations[department]);
  }
  const dept = randomElement(Object.keys(designations));
  return randomElement(designations[dept]);
}

function generateOrganizationName() {
  return randomElement(companyNames);
}

function generateSalaryRange(designation) {
  let baseSalary;
  
  if (designation.includes('Junior') || designation.includes('Associate') || designation.includes('Intern')) {
    baseSalary = randomInt(30000, 60000);
  } else if (designation.includes('Senior') || designation.includes('Lead')) {
    baseSalary = randomInt(80000, 150000);
  } else if (designation.includes('Manager') || designation.includes('Manager')) {
    baseSalary = randomInt(90000, 180000);
  } else if (designation.includes('Director')) {
    baseSalary = randomInt(150000, 250000);
  } else if (designation.includes('VP') || designation.includes('Vice President')) {
    baseSalary = randomInt(200000, 400000);
  } else if (designation.includes('Chief') || designation.includes('C-Suite')) {
    baseSalary = randomInt(300000, 600000);
  } else if (designation.includes('Intern')) {
    baseSalary = randomInt(20000, 40000);
  } else {
    baseSalary = randomInt(50000, 100000);
  }
  
  const minSalary = baseSalary;
  const maxSalary = Math.round(baseSalary * randomInt(12, 18) / 10);
  
  return {
    currency: 'USD',
    minAnnual: minSalary,
    maxAnnual: maxSalary,
    minMonthly: Math.round(minSalary / 12),
    maxMonthly: Math.round(maxSalary / 12),
    formatted: `$${minSalary.toLocaleString()} - $${maxSalary.toLocaleString()} per annum`
  };
}

function generateJoiningDate() {
  const currentYear = new Date().getFullYear();
  const year = randomInt(currentYear - 10, currentYear);
  const month = randomInt(1, 12);
  const day = randomInt(1, 28);
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function generateReportingManager() {
  return randomElement(reportingManagers);
}

function generateEmployeeData() {
  const employeeId = generateEmployeeId();
  const department = generateDepartment();
  const designation = generateDesignation(department);
  const joiningDate = generateJoiningDate();
  
  const firstNames = ['James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'];
  
  const firstName = randomElement(firstNames);
  const lastName = randomElement(lastNames);
  
  return {
    employeeId,
    firstName,
    lastName,
    fullName: `${firstName} ${lastName}`,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${randomInt(1, 99)}@company.com`,
    department,
    designation,
    organization: generateOrganizationName(),
    salaryRange: generateSalaryRange(designation),
    joiningDate,
    reportingManager: generateReportingManager(),
    status: randomElement(['Active', 'Active', 'Active', 'On Leave', 'Probation']),
    employeeType: randomElement(['Full-time', 'Part-time', 'Contract', 'Intern'])
  };
}

function generateEmployeeDataBulk(count) {
  return Array(count).fill(null).map(() => generateEmployeeData());
}

function generateCompanyData() {
  const orgName = generateOrganizationName();
  const departmentCount = randomInt(5, 15);
  const departments = Array(departmentCount).fill(null).map(() => generateDepartment()).filter((d, i, arr) => arr.indexOf(d) === i);
  
  return {
    companyName: orgName,
    departments,
    employeeCount: randomInt(50, 5000),
    founded: randomInt(1990, 2023),
    industry: randomElement(['Technology', 'Finance', 'Healthcare', 'Education', 'Retail', 'Manufacturing', 'Media', 'Consulting']),
    headquarters: randomElement(['New York', 'San Francisco', 'London', 'Singapore', 'Berlin', 'Sydney', 'Toronto', 'Dubai']),
    website: `https://www.${orgName.toLowerCase().replace(/\s+/g, '')}.com`,
    isTestData: true
  };
}

export {
  generateEmployeeId,
  generateDepartment,
  generateDesignation,
  generateOrganizationName,
  generateSalaryRange,
  generateJoiningDate,
  generateReportingManager,
  generateEmployeeData,
  generateEmployeeDataBulk,
  generateCompanyData,
  departments,
  designations,
  companyNames
};
