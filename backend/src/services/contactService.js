// Contact Information Generator Service

const socialMediaPlatforms = [
  'Twitter', 'LinkedIn', 'Instagram', 'Facebook', 'GitHub', 'YouTube', 
  'TikTok', 'Reddit', 'Pinterest', 'Snapchat', 'Discord', 'Telegram'
];

function randomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateDigitString(length) {
  let result = '';
  for (let i = 0; i < length; i++) {
    result += randomInt(0, 9).toString();
  }
  return result;
}

function generateMobileNumber(country = 'US') {
  const formats = {
    US: () => `+1 ${randomInt(200, 999)} ${randomInt(200, 999)} ${generateDigitString(4)}`,
    UK: () => `+44 ${randomInt(7000, 7999)} ${generateDigitString(6)}`,
    India: () => `+91 ${randomInt(6000, 9999)} ${generateDigitString(8)}`,
    Australia: () => `+61 ${randomInt(400, 499)} ${generateDigitString(8)}`,
    Canada: () => `+1 ${randomInt(200, 999)} ${randomInt(200, 999)} ${generateDigitString(4)}`,
    Germany: () => `+49 ${randomInt(150, 159)} ${generateDigitString(9)}`,
    France: () => `+33 ${randomInt(600, 799)} ${generateDigitString(8)}`,
    Singapore: () => `+65 ${randomInt(8000, 9999)} ${generateDigitString(8)}`,
    UAE: () => `+971 ${randomInt(50, 59)} ${generateDigitString(7)}`,
    Japan: () => `+81 ${randomInt(70, 90)} ${generateDigitString(9)}`,
    China: () => `+86 ${randomInt(130, 199)} ${generateDigitString(9)}`,
    Brazil: () => `+55 ${randomInt(11, 99)} ${generateDigitString(9)}`,
    Default: () => `+1 ${randomInt(200, 999)} ${randomInt(200, 999)} ${generateDigitString(4)}`
  };
  
  return (formats[country] || formats.Default)();
}

function generateLandlineNumber(country = 'US') {
  const formats = {
    US: () => `(${randomInt(200, 999)}) ${randomInt(200, 999)}-${generateDigitString(4)}`,
    UK: () => `01${randomInt(1, 9)} ${generateDigitString(4)} ${generateDigitString(6)}`,
    India: () => `+91 ${randomInt(11, 99)} ${generateDigitString(7)}`,
    Australia: () => `(0${randomInt(2, 8)}) ${generateDigitString(8)}`,
    Canada: () => `(${randomInt(200, 999)}) ${randomInt(200, 999)}-${generateDigitString(4)}`,
    Default: () => `(${randomInt(100, 999)}) ${randomInt(100, 999)}-${generateDigitString(4)}`
  };
  
  return (formats[country] || formats.Default)();
}

function generateExtension() {
  return generateDigitString(randomInt(3, 6));
}

function generateWebsiteUrl() {
  const domains = [
    'example.com', 'testsite.com', 'demo.com', 'company.com', 
    'business.io', 'website.com', 'online.com', 'webportal.com'
  ];
  const subdomains = ['www', 'shop', 'blog', 'api', 'portal', 'admin', 'dev', 'staging'];
  const domain = randomElement(domains);
  const subdomain = randomElement(subdomains);
  
  return `https://${subdomain}.${domain}`;
}

function generateSocialMediaHandle(platform) {
  const prefixes = ['user', 'official', 'the', 'real', 'official', 'its', 'get'];
  const suffixes = ['2024', 'pro', 'hq', 'official', 'team', 'page'];
  
  const handlePatterns = {
    Twitter: () => `@${randomElement(prefixes).toLowerCase()}_${generateDigitString(randomInt(4, 8))}`,
    LinkedIn: () => `in/${randomElement(prefixes).toLowerCase()}${generateDigitString(randomInt(3, 6))}`,
    Instagram: () => `@${randomElement(prefixes).toLowerCase()}${randomElement(suffixes)}`,
    Facebook: () => `${randomElement(prefixes)}${generateDigitString(randomInt(4, 10))}`,
    GitHub: () => `${randomElement(prefixes).toLowerCase()}${randomInt(1, 999)}`,
    YouTube: () => `${randomElement(prefixes)}Channel${randomInt(100, 9999)}`,
    TikTok: () => `@${randomElement(prefixes).toLowerCase()}${generateDigitString(randomInt(4, 8))}`,
    Reddit: () => `u/${randomElement(prefixes).toLowerCase()}_${generateDigitString(randomInt(4, 8))}`,
    Pinterest: () => `${randomElement(prefixes).toLowerCase()}${generateDigitString(randomInt(4, 8))}`,
    Snapchat: () => `${randomElement(prefixes).toLowerCase()}${generateDigitString(randomInt(4, 8))}`,
    Discord: () => `${randomElement(prefixes)}${generateDigitString(randomInt(4, 8))}#${randomInt(1000, 9999)}`,
    Telegram: () => `@${randomElement(prefixes).toLowerCase()}${randomElement(suffixes)}`
  };
  
  return (handlePatterns[platform] || handlePatterns.Twitter)();
}

function generateAllSocialMediaHandles() {
  const handles = {};
  socialMediaPlatforms.forEach(platform => {
    handles[platform.toLowerCase().replace(' ', '_')] = generateSocialMediaHandle(platform);
  });
  return handles;
}

function generateContactInfo(country = 'US') {
  return {
    mobileNumber: generateMobileNumber(country),
    landlineNumber: generateLandlineNumber(country),
    extension: generateExtension(),
    websiteUrl: generateWebsiteUrl(),
    ...generateAllSocialMediaHandles()
  };
}

function generateContactInfos(count, country = 'US') {
  return Array(count).fill(null).map(() => generateContactInfo(country));
}

export {
  generateMobileNumber,
  generateLandlineNumber,
  generateExtension,
  generateWebsiteUrl,
  generateSocialMediaHandle,
  generateAllSocialMediaHandles,
  generateContactInfo,
  generateContactInfos,
  socialMediaPlatforms
};
