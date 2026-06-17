// Text Data Generator Service

const loremIpsum = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`;

const words = [
  'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit',
  'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore',
  'magna', 'aliqua', 'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud',
  'exercitation', 'ullamco', 'laboris', 'nisi', 'aliquip', 'ex', 'ea', 'commodo',
  'consequat', 'duis', 'aute', 'irure', 'reprehenderit', 'voluptate', 'velit',
  'esse', 'cillum', 'fugiat', 'nulla', 'pariatur', 'excepteur', 'sint', 'occaecat',
  'cupidatat', 'non', 'proident', 'sunt', 'culpa', 'officia', 'deserunt', 'mollit',
  'anim', 'id', 'est', 'laborum', 'accumsan', 'facilisis', 'turpis', 'gravida',
  'fermentum', 'metus', 'vitae', 'justo', 'eget', 'mollis', 'cras', 'tincidunt',
  'rhoncus', 'pellentesque', 'habitant', 'morbi', 'tristique', 'senectus', 'netus',
  'malesuada', 'fames', 'ac', 'turpis', 'egestas', 'proin', 'sagittis', 'nisl'
];

const usernames = [
  'qa_engineer', 'tester_pro', 'automation_guru', 'devops_ninja', 'sdet_lead',
  'bug_hunter', 'quality_champ', 'test_architect', 'qa_master', 'automation_expert',
  'test_automation_pro', 'software_tester', 'quality_assurance', 'test_lead',
  'senior_qa', 'junior_tester', 'qa_analyst', 'manual_tester', 'api_tester',
  'performance_tester', 'security_tester', 'mobile_tester', 'web_tester'
];

const firstNames = [
  'James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda',
  'William', 'Elizabeth', 'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica',
  'Thomas', 'Sarah', 'Christopher', 'Karen', 'Charles', 'Lisa', 'Daniel', 'Nancy',
  'Matthew', 'Betty', 'Anthony', 'Margaret', 'Mark', 'Sandra', 'Donald', 'Ashley',
  'Steven', 'Kimberly', 'Paul', 'Emily', 'Andrew', 'Donna', 'Joshua', 'Michelle',
  'Kenneth', 'Dorothy', 'Kevin', 'Carol', 'Brian', 'Amanda', 'George', 'Melissa',
  'Timothy', 'Deborah', 'Ronald', 'Stephanie', 'Edward', 'Rebecca', 'Jason', 'Sharon',
  'Jeffrey', 'Laura', 'Ryan', 'Cynthia', 'Jacob', 'Kathleen', 'Gary', 'Amy'
];

const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
  'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson',
  'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson',
  'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker',
  'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores',
  'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell', 'Carter'
];

const companies = [
  'TechCorp Solutions', 'InnovateTech', 'Digital Dynamics', 'CloudFirst Systems',
  'DataDriven Inc', 'Smart Solutions', 'NextGen Software', 'FutureTech Labs',
  'Quantum Computing Co', 'CyberSecure Ltd', 'Agile Innovations', 'DevOps Masters',
  'TestAutomation Pro', 'QualityFirst Systems', 'BugFree Software', 'ReliableCode Inc',
  'Performance Plus', 'LoadTest Masters', 'SecurityFirst Corp', 'MobileFirst Tech'
];

const domains = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'company.com', 'tech.io', 'mail.org'];

function randomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateRandomWord() {
  return randomElement(words);
}

function generateRandomWords(count) {
  return Array(count).fill(null).map(() => generateRandomWord()).join(' ');
}

function generateRandomSentence(minWords = 5, maxWords = 15) {
  const wordCount = randomInt(minWords, maxWords);
  const sentence = generateRandomWords(wordCount);
  return sentence.charAt(0).toUpperCase() + sentence.slice(1) + '.';
}

function generateRandomSentences(count) {
  return Array(count).fill(null).map(() => generateRandomSentence()).join(' ');
}

function generateRandomParagraph(sentenceCount = 5) {
  return generateRandomSentences(sentenceCount);
}

function generateRandomParagraphs(count) {
  return Array(count).fill(null).map(() => generateRandomParagraph()).join('\n\n');
}

function generateLoremIpsum(count) {
  const result = [];
  for (let i = 0; i < count; i++) {
    result.push(loremIpsum);
  }
  return result.join('\n\n');
}

function generateUsername() {
  const prefixes = ['user', 'test', 'demo', 'qa', 'admin', 'dev'];
  const suffixes = ['123', '456', '789', 'abc', 'xyz', '2024', '01', '99'];
  const prefix = randomElement(prefixes);
  const suffix = randomElement(suffixes);
  const number = randomInt(1, 999);
  return `${prefix}${suffix}${number}`;
}

function generateDisplayName() {
  return `${randomElement(firstNames)} ${randomElement(lastNames)}`;
}

function generateCompanyName() {
  return randomElement(companies);
}

function generateEmail(firstName, lastName) {
  const fn = (firstName || randomElement(firstNames)).toLowerCase();
  const ln = (lastName || randomElement(lastNames)).toLowerCase();
  const patterns = [
    `${fn}.${ln}@${randomElement(domains)}`,
    `${fn[0]}${ln}@${randomElement(domains)}`,
    `${fn}_${ln}@${randomElement(domains)}`,
    `${fn}${ln}${randomInt(1, 99)}@${randomElement(domains)}`,
    `${fn}.${ln}${randomInt(1, 99)}@${randomElement(domains)}`
  ];
  return randomElement(patterns);
}

function generatePassword(length = 12) {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';
  let password = '';
  for (let i = 0; i < length; i++) {
    password += chars[Math.floor(Math.random() * chars.length)];
  }
  return password;
}

function generateUrl() {
  const protocols = ['http', 'https'];
  const domains = ['example.com', 'testsite.com', 'demo.io', 'qa-app.com', 'staging.com'];
  const paths = ['/', '/home', '/about', '/contact', '/products', '/services', '/api/v1', '/login', '/register'];
  const protocol = randomElement(protocols);
  const domain = randomElement(domains);
  const path = randomElement(paths);
  return `${protocol}://${domain}${path}`;
}

function generateHashtag() {
  const topics = ['QA', 'Testing', 'Automation', 'DevOps', 'Software', 'Tech', 'Code', 'Development', 'Engineering', 'Quality'];
  const actions = ['Life', 'Tips', 'News', 'Tools', 'Best', 'Top', 'Guide', 'Tutorial', 'Hacks', 'Learn'];
  return `#${randomElement(topics)}${randomElement(actions)}`;
}

function generateHashtags(count = 5) {
  return Array(count).fill(null).map(() => generateHashtag()).join(' ');
}

function generateComment() {
  const starters = ['Great', 'Excellent', 'Nice', 'Good', 'Awesome', 'Amazing', 'Cool', 'Super', 'Fantastic', 'Brilliant'];
  const subjects = ['work', 'job', 'effort', 'result', 'output', 'quality', 'design', 'feature', 'product', 'service'];
  const endings = ['!', ' Keep it up!', ' Well done!', ' Very helpful!', ' Perfect!', ''];
  return `${randomElement(starters)} ${randomElement(subjects)}${randomElement(endings)}`;
}

function generateProductDescription() {
  const adjectives = ['Premium', 'High-quality', 'Professional', 'Advanced', 'Modern', 'Reliable', 'Durable', 'Efficient'];
  const products = ['Software Solution', 'Application', 'Tool', 'System', 'Platform', 'Service', 'Product', 'Framework'];
  const features = ['with advanced features', 'for seamless integration', 'with user-friendly interface', 'for optimal performance', 'with comprehensive support', 'designed for efficiency', 'built for scalability', 'with robust security'];
  return `${randomElement(adjectives)} ${randomElement(products)} ${randomElement(features)}.`;
}

function generateReview() {
  const ratings = ['5 stars', '4 stars', 'Excellent', 'Very Good', 'Outstanding', 'Impressive'];
  const aspects = ['quality', 'performance', 'usability', 'design', 'features', 'support', 'value', 'reliability'];
  return `Rating: ${randomElement(ratings)}. ${randomElement(aspects).charAt(0).toUpperCase() + randomElement(aspects).slice(1)} is exceptional. Would definitely recommend to others!`;
}

function generateBlogContent(paragraphCount = 5) {
  const intro = 'In today\'s rapidly evolving technological landscape, ';
  const middle = generateRandomParagraphs(paragraphCount - 2);
  const conclusion = `\n\nIn conclusion, ${generateRandomSentence(8, 12)} Whether you are a beginner or an experienced professional, ${generateRandomSentence(6, 10)} Remember to stay updated with the latest trends and best practices.`;
  return intro + middle + conclusion;
}

function generateText(options) {
  const {
    type = 'random_words',
    count = 10,
    minLength = 0,
    maxLength = 1000,
    language = 'en'
  } = options;

  let result;
  switch (type) {
    case 'lorem_ipsum':
      result = generateLoremIpsum(count);
      break;
    case 'random_paragraphs':
      result = generateRandomParagraphs(count);
      break;
    case 'random_sentences':
      result = generateRandomSentences(count);
      break;
    case 'random_words':
      result = generateRandomWords(count);
      break;
    case 'random_word':
      result = generateRandomWord();
      break;
    case 'username':
      result = generateUsername();
      break;
    case 'usernames':
      result = Array(count).fill(null).map(() => generateUsername()).join('\n');
      break;
    case 'display_name':
      result = generateDisplayName();
      break;
    case 'display_names':
      result = Array(count).fill(null).map(() => generateDisplayName()).join('\n');
      break;
    case 'company_name':
      result = generateCompanyName();
      break;
    case 'company_names':
      result = Array(count).fill(null).map(() => generateCompanyName()).join('\n');
      break;
    case 'email':
      result = generateEmail();
      break;
    case 'emails':
      result = Array(count).fill(null).map(() => generateEmail()).join('\n');
      break;
    case 'password':
      result = generatePassword(count);
      break;
    case 'passwords':
      result = Array(count).fill(null).map(() => generatePassword(options.passwordLength || 12)).join('\n');
      break;
    case 'url':
      result = generateUrl();
      break;
    case 'urls':
      result = Array(count).fill(null).map(() => generateUrl()).join('\n');
      break;
    case 'hashtag':
      result = generateHashtag();
      break;
    case 'hashtags':
      result = generateHashtags(count);
      break;
    case 'comment':
      result = generateComment();
      break;
    case 'comments':
      result = Array(count).fill(null).map(() => generateComment()).join('\n');
      break;
    case 'product_description':
      result = generateProductDescription();
      break;
    case 'product_descriptions':
      result = Array(count).fill(null).map(() => generateProductDescription()).join('\n\n');
      break;
    case 'review':
      result = generateReview();
      break;
    case 'reviews':
      result = Array(count).fill(null).map(() => generateReview()).join('\n\n');
      break;
    case 'blog_content':
      result = generateBlogContent(count);
      break;
    default:
      result = generateRandomWords(count);
  }

  return result;
}

export {
  generateText,
  generateEmail,
  generateUsername,
  generatePassword,
  generateUrl,
  generateDisplayName,
  generateCompanyName,
  generateRandomWord,
  generateRandomWords,
  generateRandomSentence,
  generateRandomSentences,
  generateRandomParagraph,
  generateRandomParagraphs,
  generateLoremIpsum,
  generateHashtag,
  generateHashtags,
  generateComment,
  generateProductDescription,
  generateReview,
  generateBlogContent
};
