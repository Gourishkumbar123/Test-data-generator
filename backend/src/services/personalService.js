// Personal Information Generator Service

const firstNamesByCountry = {
  US: ['James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth', 'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica', 'Thomas', 'Sarah', 'Christopher', 'Karen'],
  UK: ['Oliver', 'Emma', 'Harry', 'Charlotte', 'George', 'Amelia', 'Jack', 'Sophia', 'William', 'Isabella', 'Thomas', 'Mia', 'Charlie', 'Harper', 'Jacob', 'Evelyn', 'Oscar', 'Aria', 'James', 'Lily'],
  India: ['Arjun', 'Priya', 'Rahul', 'Sneha', 'Vikram', 'Anjali', 'Aditya', 'Kavya', 'Rohan', 'Pooja', 'Amit', 'Neha', 'Sanjay', 'Meera', 'Kiran', 'Riya', 'Deepak', 'Nisha', 'Gaurav', 'Swati'],
  Germany: ['Hans', 'Maria', 'Peter', 'Anna', 'Michael', 'Katherine', 'Wolfgang', 'Elisabeth', 'Thomas', 'Stefanie', 'Christian', 'Julia', 'Andreas', 'Sandra', 'Matthias', 'Nicole', 'Sebastian', 'Sabine', 'Martin', 'Laura'],
  France: ['Jean', 'Marie', 'Pierre', 'Sylvie', 'Michel', 'Catherine', 'Nicolas', 'Anne', 'Philippe', 'Françoise', 'Laurent', 'Valérie', 'Alain', 'Monique', 'François', 'Dominique', 'Bernard', 'Martine', 'Patrick', 'Christine'],
  Spain: ['Pablo', 'Maria', 'Carlos', 'Carmen', 'Alejandro', 'Isabel', 'Daniel', 'Laura', 'David', 'Marta', 'Javier', 'Sara', 'Miguel', 'Lucía', 'Fernando', 'Elena', 'Sergio', 'Ana', 'Roberto', 'Rosa'],
  Japan: ['Yuki', 'Sakura', 'Haruto', 'Aoi', 'Sota', 'Hana', 'Ren', 'Mei', 'Riku', 'Yuna', 'Kaito', 'Natsuki', 'Ryo', 'Saki', 'Hiroto', 'Aina', 'Kenshin', 'Miyu', 'Sora', 'Rin'],
  China: ['Wei', 'Xiu', 'Ming', 'Li', 'Jun', 'Yan', 'Bo', 'Xiao', 'Cheng', 'Hua', 'Guo', 'Lin', 'Wang', 'Zhang', 'Liu', 'Chen', 'Yang', 'Huang', 'Zhao', 'Wu'],
  Brazil: ['João', 'Maria', 'Pedro', 'Ana', 'Lucas', 'Julia', 'Gabriel', 'Gabriela', 'Rafael', 'Beatriz', 'Matheus', 'Larissa', 'Felipe', 'Amanda', 'Vinícius', 'Camila', 'Bruno', 'Leticia', 'Gustavo', 'Carolina'],
  Russia: ['Ivan', 'Anna', 'Dmitri', 'Maria', 'Alexander', 'Olga', 'Sergei', 'Natasha', 'Nikolai', 'Ekaterina', 'Viktor', 'Tatiana', 'Andrei', 'Irina', 'Pavel', 'Yulia', 'Maxim', 'Svetlana', 'Vladimir', 'Elena'],
  UAE: ['Mohammed', 'Fatima', 'Ahmed', 'Aisha', 'Omar', 'Sara', 'Khalid', 'Maha', 'Rashid', 'Noor', 'Saeed', 'Lina', 'Ali', 'Yasmin', 'Hassan', 'Reem', 'Tariq', 'Dana', 'Faisal', 'Rawan'],
  Australia: ['Oliver', 'Charlotte', 'Noah', 'Mia', 'Jack', 'Harper', 'William', 'Evelyn', 'James', 'Aria', 'Benjamin', 'Lily', 'Lucas', 'Grace', 'Henry', 'Chloe', 'Mason', 'Sophie', 'Ethan', 'Zoe']
};

const lastNamesByCountry = {
  US: ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'],
  UK: ['Smith', 'Jones', 'Williams', 'Brown', 'Taylor', 'Davies', 'Wilson', 'Evans', 'Thomas', 'Johnson', 'Roberts', 'Walker', 'Wright', 'Robinson', 'Thompson', 'White', 'Hughes', 'Edwards', 'Green', 'Hall'],
  India: ['Singh', 'Sharma', 'Patel', 'Kumar', 'Gupta', 'Singh', 'Agarwal', 'Verma', 'Reddy', 'Johri', 'Chandra', 'Agarwal', 'Jain', 'Mehta', 'Shah', 'Pandey', 'Mishra', 'Rao', 'Nair', 'Iyer'],
  Germany: ['Müller', 'Schmidt', 'Schneider', 'Fischer', 'Weber', 'Meyer', 'Wagner', 'Becker', 'Schulz', 'Hoffmann', 'Schäfer', 'Koch', 'Bauer', 'Richter', 'Klein', 'Wolf', 'Schröder', 'Neumann', 'Schwarz', 'Zimmermann'],
  France: ['Martin', 'Bernard', 'Dubois', 'Thomas', 'Robert', 'Richard', 'Petit', 'Durand', 'Leroy', 'Moreau', 'Simon', 'Laurent', 'Michel', 'Garcia', 'Martinez', 'Bernard', 'Roux', 'Vincent', 'Turner', 'Fournier'],
  Spain: ['García', 'Rodríguez', 'González', 'Fernández', 'López', 'Martínez', 'Sánchez', 'Pérez', 'Gómez', 'Martín', 'Jiménez', 'Ruiz', 'Hernández', 'Díaz', 'Moreno', 'Muñoz', 'Alvarez', 'Romero', 'Alonso', 'Gutierrez'],
  Japan: ['Sato', 'Suzuki', 'Takahashi', 'Tanaka', 'Watanabe', 'Ito', 'Nakamura', 'Kobayashi', 'Kato', 'Yoshida', 'Yamada', 'Sasaki', 'Yamamoto', 'Hayashi', 'Kimura', 'Shimizu', 'Yamazaki', 'Matsumoto', 'Inoue', 'Kimura'],
  China: ['Wang', 'Li', 'Zhang', 'Liu', 'Chen', 'Yang', 'Huang', 'Zhao', 'Wu', 'Zhou', 'Xu', 'Sun', 'Ma', 'Zhu', 'Hu', 'Guo', 'He', 'Lin', 'Luo', 'Cheng'],
  Brazil: ['Silva', 'Santos', 'Oliveira', 'Souza', 'Costa', 'Pereira', 'Lima', 'Ferreira', 'Alves', 'Pinto', 'Carvalho', 'Rocha', 'Ribeiro', 'Martins', 'Freitas', 'Araujo', 'Mendes', 'Gomes', 'Rodrigues', 'Correia'],
  Russia: ['Ivanov', 'Petrov', 'Sidorov', 'Fedorov', 'Popov', 'Sergeev', 'Nikolaev', 'Egorov', 'Pavlov', 'Semenov', 'Golubev', 'Volkov', 'Kuznetsov', 'Privalov', 'Kozlov', 'Ilyin', 'Gusev', 'Mironov', 'Frolov', 'Orlov'],
  UAE: ['Al Mansouri', 'Al Maktoum', 'Al Nahyan', 'Al Qasimi', 'Al Sharqi', 'Al Zaabi', 'Al Romaithi', 'Al Muhairi', 'Al Ketbi', 'Al Murar', 'Al Dhaheri', 'Al Somalli', 'Al Mazrouei', 'Al Jneibi', 'Al Gurg', 'Hassan', 'Ahmed', 'Mohammed', 'Khalid', 'Rashid'],
  Australia: ['Smith', 'Jones', 'Williams', 'Brown', 'Wilson', 'Taylor', 'Anderson', 'Thomas', 'Jackson', 'White', 'Harris', 'Martin', 'Thompson', 'Garcia', 'Martinez', 'Robinson', 'Clark', 'Rodriguez', 'Lewis', 'Lee']
};

const genders = ['Male', 'Female', 'Other', 'Prefer not to say'];
const maritalStatuses = ['Single', 'Married', 'Divorced', 'Widowed', 'Separated', 'Domestic Partnership'];
const nationalities = ['American', 'British', 'Indian', 'German', 'French', 'Spanish', 'Japanese', 'Chinese', 'Brazilian', 'Russian', 'UAE', 'Australian', 'Canadian', 'Italian', 'Dutch', 'Swedish', 'Mexican', 'South African', 'Singapore', 'Malaysian'];

function randomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateAge(min = 18, max = 80) {
  return randomInt(min, max);
}

function generateDateOfBirth(age) {
  const currentYear = new Date().getFullYear();
  const birthYear = currentYear - (age || generateAge());
  const month = randomInt(1, 12);
  const day = randomInt(1, 28);
  return `${birthYear}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function generateMiddleName(gender) {
  const maleMiddle = ['James', 'William', 'Robert', 'John', 'Michael', 'David', 'Richard', 'Joseph', 'Thomas', 'Charles'];
  const femaleMiddle = ['Marie', 'Anne', 'Rose', 'Grace', 'Elizabeth', 'Jane', 'Mary', 'Louise', 'Claire', 'Belle'];
  return randomElement(gender === 'Male' ? maleMiddle : gender === 'Female' ? femaleMiddle : [...maleMiddle, ...femaleMiddle]);
}

function generateNickname(firstName) {
  const nicknames = {
    'James': ['Jim', 'Jimmy', 'J'],
    'Michael': ['Mike', 'Mick', 'M'],
    'Robert': ['Bob', 'Rob', 'Bobby'],
    'William': ['Bill', 'Billy', 'Will'],
    'Richard': ['Rich', 'Dick', 'Rick'],
    'Joseph': ['Joe', 'Joey', 'J'],
    'Christopher': ['Chris', 'Christy', 'Topher'],
    'Patricia': ['Pat', 'Trish', 'Patti'],
    'Jennifer': ['Jen', 'Jenny', 'Jenna'],
    'Elizabeth': ['Liz', 'Beth', 'Eliza', 'Betty'],
    'Margaret': ['Maggie', 'Peggy', 'Marge'],
    'Charlotte': ['Charlie', 'Lottie', 'Char'],
    'William': ['Will', 'Billy', 'Willy'],
    'Robert': ['Bob', 'Rob', 'Bobby'],
    'Daniel': ['Dan', 'Danny', 'D'],
    'Matthew': ['Matt', 'Mattie', 'Matty'],
    'Anthony': ['Tony', 'Ant', 'T'],
    'Sophia': ['Sophie', 'Soph', 'Sophy'],
    'Isabella': ['Izzy', 'Bella', 'Belle'],
    'Olivia': ['Liv', 'Livia', 'Ollie']
  };
  
  if (firstName && nicknames[firstName]) {
    return randomElement(nicknames[firstName]);
  }
  return firstName ? firstName.substring(0, 3) + 'y' : 'Nick';
}

function generatePersonalInfo(country = 'US') {
  const countryCode = country.toUpperCase();
  const firstNames = firstNamesByCountry[countryCode] || firstNamesByCountry.US;
  const lastNames = lastNamesByCountry[countryCode] || lastNamesByCountry.US;
  
  const gender = randomElement(genders);
  const firstName = randomElement(firstNames);
  const lastName = randomElement(lastNames);
  const age = generateAge();
  const middleName = generateMiddleName(gender);
  
  return {
    firstName,
    middleName,
    lastName,
    fullName: `${firstName} ${middleName} ${lastName}`,
    nickname: generateNickname(firstName),
    gender,
    dateOfBirth: generateDateOfBirth(age),
    age,
    maritalStatus: randomElement(maritalStatuses),
    nationality: randomElement(nationalities)
  };
}

function generatePersonalInfos(count, country = 'US') {
  return Array(count).fill(null).map(() => generatePersonalInfo(country));
}

export {
  generatePersonalInfo,
  generatePersonalInfos,
  generateAge,
  generateDateOfBirth,
  generateMiddleName,
  generateNickname,
  firstNamesByCountry,
  lastNamesByCountry,
  genders,
  maritalStatuses,
  nationalities
};
