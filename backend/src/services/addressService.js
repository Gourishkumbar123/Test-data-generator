// Address Generator Service for Multiple Countries

const addressData = {
  India: {
    states: ['Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Delhi', 'Jammu and Kashmir', 'Ladakh'],
    cities: {
      'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Aurangabad', 'Solapur', 'Kolhapur', 'Thane', 'Satara', 'Ratnagiri'],
      'Karnataka': ['Bangalore', 'Mysore', 'Mangalore', 'Hubli', 'Belgaum', 'Gulbarga', 'Davanagere', 'Bellary', 'Shimoga', 'Tumkur'],
      'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tiruppur', 'Vellore', 'Erode', 'Dindigul', 'Thanjavur'],
      'Delhi': ['New Delhi', 'North Delhi', 'South Delhi', 'East Delhi', 'West Delhi', 'Central Delhi', 'Shahdara'],
      'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Jamnagar', 'Junagadh', 'Gandhinagar', 'Anand', 'Nadiad'],
      'Telangana': ['Hyderabad', 'Secunderabad', 'Warangal', 'Nizamabad', 'Karimnagar', 'Ramagundam', 'Khammam', 'Mahbubnagar', 'Nalgonda', 'Adilabad'],
      'Kerala': ['Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur', 'Kollam', 'Palakkad', 'Kannur', 'Alappuzha', 'Malappuram', 'Pathanamthitta'],
      'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Agra', 'Varanasi', 'Allahabad', 'Meerut', 'Aligarh', 'Bareilly', 'Moradabad', 'Saharanpur'],
      'West Bengal': ['Kolkata', 'Howrah', 'Asansol', 'Siliguri', 'Durgapur', 'Bardhaman', 'Malda', 'Berhampore', 'Kharagpur', 'Darjeeling'],
      'Rajasthan': ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Bikaner', 'Ajmer', 'Pilani', 'Bharatpur', 'Alwar', 'Sikar'],
      'Madhya Pradesh': ['Bhopal', 'Indore', 'Gwalior', 'Jabalpur', 'Ujjain', 'Sagar', 'Dewas', 'Satna', 'Ratlam', 'Rewa'],
      'Punjab': ['Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda', 'Mohali', 'Hoshiarpur', 'Firozpur', 'Moga', 'Sangrur'],
      'Haryana': ['Gurgaon', 'Faridabad', 'Panipat', 'Ambala', 'Rohtak', 'Hisar', 'Karnal', 'Sonipat', 'Yamunanagar', 'Panchkula'],
      'Chhattisgarh': ['Raipur', 'Bhilai', 'Bilaspur', 'Durg', 'Rajnandgaon', 'Dhamtari', 'Mahasamund', 'Kanker', 'Korba', 'Jagdalpur'],
      'Odisha': ['Bhubaneswar', 'Cuttack', 'Rourkela', 'Brahmapur', 'Puri', 'Sambalpur', 'Berhampur', 'Balasore', 'Baripada', 'Sundargarh'],
      'Bihar': ['Patna', 'Gaya', 'Bhagalpur', 'Muzaffarpur', 'Darbhanga', 'Purnia', 'Arrah', 'Begusarai', 'Katihar', 'Munger'],
      'Jharkhand': ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Ramgarh', 'Giridih', 'Dumka', 'Simdega'],
      'Andhra Pradesh': ['Visakhapatnam', 'Vijayawada', 'Guntur', 'Nellore', 'Kurnool', 'Rajahmundry', 'Kadapa', 'Tirupati', 'Anantapur', 'Eluru'],
      'Telangana': ['Hyderabad', 'Secunderabad', 'Warangal', 'Nizamabad', 'Karimnagar', 'Ramagundam', 'Khammam', 'Mahbubnagar', 'Nalgonda', 'Adilabad'],
      'Goa': ['Panaji', 'Margao', 'Vasco da Gama', 'Mapusa', 'Ponda', 'Bicholim', 'Curchorem', 'Sanquelim', 'Valpoi', 'Canacona'],
      'Assam': ['Guwahati', 'Silchar', 'Dibrugarh', 'Jorhat', 'Tezpur', 'Bongaigaon', 'Kamrup', 'Nagaon', 'Sibsagar', 'Dhubri'],
      'Kerala': ['Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur', 'Kollam', 'Palakkad', 'Kannur', 'Alappuzha', 'Malappuram', 'Pathanamthitta'],
      'Uttarakhand': ['Dehradun', 'Haridwar', 'Roorkee', 'Haldwani', 'Nainital', 'Almora', 'Rishikesh', 'Kashipur', 'Rudrapur', 'Kotdwar'],
      'Himachal Pradesh': ['Shimla', 'Mandi', 'Dharamshala', 'Solan', 'Kullu', 'Manali', 'Chandigarh', 'Bilaspur', 'Hamirpur', 'Una'],
      'Jammu and Kashmir': ['Srinagar', 'Jammu', 'Anantnag', 'Baramulla', 'Kathua', 'Udhampur', 'Sopore', 'Punch', 'Rajouri', 'Doda'],
      'Ladakh': ['Leh', 'Kargil'],
      'Tripura': ['Agartala', 'Dharmanagar', 'Udaipur', 'Kailashahar', 'Belonia', 'Sabroom', 'Bishalgarh', 'Jirania', 'Mohanpur', 'Teliamura'],
      'Manipur': ['Imphal', 'Thoubal', 'Bishnupur', 'Churachandpur', 'Chandel', 'Tengnoupal', 'Senapati', 'Ukhrul', 'Kamjong', 'Pherzawl'],
      'Meghalaya': ['Shillong', 'Tura', 'Jowai', 'Nongpoh', 'Williamnagar', 'Baghmara', 'Cherrapunji', 'Mawkyrwat', 'Khliehriat', 'Mairang'],
      'Mizoram': ['Aizawl', 'Lunglei', 'Saiha', 'Champhai', 'Serchhip', 'Kolasib', 'Lawngtlai', 'Hnahthial', 'Mamit', 'Khawzawl'],
      'Nagaland': ['Kohima', 'Dimapur', 'Mokokchung', 'Tuensang', 'Wokha', 'Zunheboto', 'Mon', 'Phek', 'Longleng', 'Kiphire'],
      'Arunachal Pradesh': ['Itanagar', 'Naharlagun', 'Pasighat', 'Tezu', 'Ziro', 'Bomdila', 'Tawang', ' Daporijo', 'Roing', 'Anini'],
      'Sikkim': ['Gangtok', 'Namchi', 'Gyalshing', 'Mangan', 'Soreng', 'Pakyong', 'Rangpo', 'Singtam', 'Geyzing', 'Jorethang'],
      'Puducherry': ['Puducherry', 'Karaikal', 'Mahe', 'Yanam']
    },
    landmarks: ['Near City Mall', 'Opposite Central Park', 'Near Railway Station', 'Next to Hospital', 'Behind School', 'Near Bus Depot', 'Close to Temple', 'Near Police Station', 'Opposite Bank', 'Near Market'],
    streetTypes: ['Road', 'Street', 'Lane', 'Avenue', 'Nagar', 'Colony', 'Sector', 'Phase', 'Block', 'Area'],
    localityPrefixes: ['Main', 'New', 'Old', 'Civil', 'Commercial', 'Industrial', 'Residential', 'Green', 'Park', 'Lake']
  },
  
  USA: {
    states: ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'],
    cities: {
      'California': ['Los Angeles', 'San Diego', 'San Jose', 'San Francisco', 'Sacramento', 'Fresno', 'Long Beach', 'Oakland', 'Bakersfield', 'Anaheim'],
      'Texas': ['Houston', 'San Antonio', 'Dallas', 'Austin', 'Fort Worth', 'El Paso', 'Arlington', 'Corpus Christi', 'Plano', 'Lubbock'],
      'Florida': ['Miami', 'Jacksonville', 'Tampa', 'Orlando', 'St. Petersburg', 'Hialeah', 'Tallahassee', 'Fort Lauderdale', 'Port St. Lucie', 'Cape Coral'],
      'New York': ['New York City', 'Buffalo', 'Rochester', 'Yonkers', 'Syracuse', 'Albany', 'New Rochelle', 'Mount Vernon', 'Schenectady', 'Utica'],
      'Illinois': ['Chicago', 'Aurora', 'Naperville', 'Joliet', 'Rockford', 'Springfield', 'Peoria', 'Elgin', 'Waukegan', 'Champaign'],
      'Pennsylvania': ['Philadelphia', 'Pittsburgh', 'Allentown', 'Reading', 'Erie', 'Scranton', 'Bethlehem', 'Lancaster', 'Levittown', 'Altoona'],
      'Ohio': ['Columbus', 'Cleveland', 'Cincinnati', 'Toledo', 'Akron', 'Dayton', 'Parma', 'Canton', 'Youngstown', 'Lorain'],
      'Georgia': ['Atlanta', 'Augusta', 'Columbus', 'Savannah', 'Athens', 'Sandy Springs', 'Macon', 'Albany', 'Alpharetta', 'Johns Creek'],
      'Michigan': ['Detroit', 'Grand Rapids', 'Warren', 'Sterling Heights', 'Ann Arbor', 'Lansing', 'Dearborn', 'Livonia', 'Troy', 'Flint'],
      'Washington': ['Seattle', 'Spokane', 'Tacoma', 'Vancouver', 'Bellevue', 'Kent', 'Everett', 'Renton', 'Yakima', 'Bellingham'],
      'Arizona': ['Phoenix', 'Tucson', 'Mesa', 'Chandler', 'Scottsdale', 'Glendale', 'Gilbert', 'Tempe', 'Peoria', 'Surprise'],
      'Massachusetts': ['Boston', 'Worcester', 'Springfield', 'Lowell', 'Cambridge', 'New Bedford', 'Brockton', 'Quincy', 'Lynn', 'Fall River'],
      'Colorado': ['Denver', 'Colorado Springs', 'Aurora', 'Fort Collins', 'Lakewood', 'Thornton', 'Arvada', 'Westminster', 'Centennial', 'Boulder'],
      'Nevada': ['Las Vegas', 'Henderson', 'Reno', 'Sparks', 'Carson City', 'North Las Vegas', 'Elko', 'Mesquite', 'Spring Valley', 'Paradise']
    },
    streetTypes: ['Street', 'Avenue', 'Road', 'Boulevard', 'Drive', 'Lane', 'Court', 'Place', 'Way', 'Circle', 'Trail', 'Parkway', 'Square'],
    landmarks: ['Near Shopping Mall', 'Opposite Park', 'Next to School', 'Behind Hospital', 'Near Gas Station', 'Close to Church', 'Near Library', 'Opposite Bank', 'Next to Restaurant', 'Near Office Complex']
  },
  
  UK: {
    counties: ['Bedfordshire', 'Berkshire', 'Bristol', 'Buckinghamshire', 'Cambridgeshire', 'Cheshire', 'Cornwall', 'Cumbria', 'Derbyshire', 'Devon', 'Dorset', 'Durham', 'East Riding of Yorkshire', 'East Sussex', 'Essex', 'Gloucestershire', 'Greater London', 'Greater Manchester', 'Hampshire', 'Herefordshire', 'Hertfordshire', 'Isle of Wight', 'Kent', 'Lancashire', 'Leicestershire', 'Lincolnshire', 'London', 'Merseyside', 'Middlesex', 'Norfolk', 'North Yorkshire', 'Northamptonshire', 'Northumberland', 'Nottinghamshire', 'Oxfordshire', 'Rutland', 'Shropshire', 'Somerset', 'South Yorkshire', 'Staffordshire', 'Suffolk', 'Surrey', 'Tyne and Wear', 'Warwickshire', 'West Midlands', 'West Sussex', 'West Yorkshire', 'Wiltshire', 'Worcestershire'],
    cities: {
      'Greater London': ['London', 'Westminster', 'Camden', 'Greenwich', 'Hackney', 'Hammersmith', 'Kensington', 'Southwark', 'Tower Hamlets', 'Wandsworth'],
      'Greater Manchester': ['Manchester', 'Salford', ' Bolton', 'Bury', 'Oldham', 'Rochdale', 'Stockport', 'Tameside', 'Trafford', 'Wigan'],
      'West Midlands': ['Birmingham', 'Coventry', 'Dudley', 'Sandwell', 'Solihull', 'Walsall', 'Wolverhampton'],
      'West Yorkshire': ['Leeds', 'Bradford', 'Wakefield', 'Huddersfield', 'Keighley', 'Halifax', 'Shipley'],
      'Merseyside': ['Liverpool', 'Southport', 'St Helens', 'Wirral', 'Bootle', 'South Sefton', 'Ainsdale'],
      'South Yorkshire': ['Sheffield', 'Barnsley', 'Doncaster', 'Rotherham'],
      'Tyne and Wear': ['Newcastle upon Tyne', 'Sunderland', 'Gateshead', 'North Tyneside', 'South Tyneside'],
      'Kent': ['Maidstone', 'Canterbury', 'Dover', 'Rochester', 'Ashford', 'Tunbridge Wells', 'Margate', 'Chatham'],
      'Essex': ['Chelmsford', 'Colchester', 'Southend-on-Sea', 'Harlow', 'Stevenage', 'Basildon', 'Braintree', 'Hertford'],
      'Hampshire': ['Southampton', 'Portsmouth', 'Winchester', 'Basingstoke', 'Farnborough', 'Eastleigh', 'Havant', 'Gosport'],
      'Surrey': ['Guildford', 'Woking', 'Camberley', 'Redhill', 'Reigate', 'Epsom', 'Farnham', 'Leatherhead'],
      'Middlesex': ['Hounslow', 'Richmond', 'Twickenham', 'Uxbridge', 'Harrow', 'Edgware', 'Ruislip', 'Pinner'],
      'Devon': ['Exeter', 'Plymouth', 'Torquay', 'Paignton', 'Bideford', 'Barnstaple', 'Newton Abbot', 'Tiverton'],
      'Cornwall': ['Truro', 'Falmouth', 'Penzance', 'St Austell', 'Newquay', 'Camborne', 'Redruth', 'Bodmin']
    },
    streetTypes: ['Road', 'Street', 'Lane', 'Avenue', 'Close', 'Drive', 'Way', 'Gardens', 'Crescent', 'Place', 'Square', 'Hill', 'Park', 'Green', 'View'],
    landmarks: ['Near the Station', 'Opposite Church', 'Next to Post Office', 'Behind the Pub', 'Near School', 'Close to Hospital', 'Near High Street', 'Opposite Park', 'Next to Library', 'Near Bus Stop']
  },
  
  Canada: {
    provinces: ['Alberta', 'British Columbia', 'Manitoba', 'New Brunswick', 'Newfoundland and Labrador', 'Northwest Territories', 'Nova Scotia', 'Nunavut', 'Ontario', 'Prince Edward Island', 'Quebec', 'Saskatchewan', 'Yukon'],
    cities: {
      'Ontario': ['Toronto', 'Ottawa', 'Mississauga', 'Brampton', 'Hamilton', 'London', 'Markham', 'Vaughan', 'Kitchener', 'Windsor'],
      'Quebec': ['Montreal', 'Quebec City', 'Laval', 'Gatineau', 'Longueuil', 'Sherbrooke', 'Saguenay', 'Levis', 'Trois-Rivieres', 'Drummondville'],
      'British Columbia': ['Vancouver', 'Surrey', 'Burnaby', 'Richmond', 'Kelowna', 'Abbotsford', 'Coquitlam', 'Saanich', 'Delta', 'Langley'],
      'Alberta': ['Calgary', 'Edmonton', 'Red Deer', 'Lethbridge', 'Airdrie', 'St Albert', 'Grande Prairie', 'Lloydminster', 'Spruce Grove', 'Okotoks'],
      'Manitoba': ['Winnipeg', 'Brandon', 'Steinbach', 'Portage la Prairie', 'Winkler', 'Selkirk', 'Dauphin', 'Morden', 'The Pas', 'Thompson'],
      'Nova Scotia': ['Halifax', 'Sydney', 'Dartmouth', 'Truro', 'New Glasgow', 'Glace Bay', 'Kentville', 'Sydney Mines', 'Lockeport', 'Pictou'],
      'New Brunswick': ['Moncton', 'Saint John', 'Fredericton', 'Bathurst', 'Miramichi', 'Edmundston', 'Campbellton', 'Grand Falls', 'Oromocto', 'Shediac']
    },
    streetTypes: ['Street', 'Avenue', 'Road', 'Boulevard', 'Drive', 'Lane', 'Court', 'Place', 'Way', 'Crescent', 'Circle', 'Line'],
    landmarks: ['Near Mall', 'Opposite Park', 'Next to School', 'Behind Hospital', 'Near Transit', 'Close to Library', 'Near Shopping Center', 'Opposite Bank', 'Next to Restaurant', 'Near Community Center']
  },
  
  Australia: {
    states: ['New South Wales', 'Victoria', 'Queensland', 'Western Australia', 'South Australia', 'Tasmania', 'Australian Capital Territory', 'Northern Territory'],
    cities: {
      'New South Wales': ['Sydney', 'Newcastle', 'Central Coast', 'Wollongong', 'Campbelltown', 'Liverpool', 'Parramatta', 'Blacktown', 'Camden', 'Penrith'],
      'Victoria': ['Melbourne', 'Geelong', 'Ballarat', 'Bendigo', 'Melton', 'Sunbury', 'Mildura', 'Shepparton', 'Traralgon', 'Warrnambool'],
      'Queensland': ['Brisbane', 'Gold Coast', 'Sunshine Coast', 'Townsville', 'Cairns', 'Toowoomba', 'Mackay', 'Rockhampton', 'Bundaberg', 'Hervey Bay'],
      'Western Australia': ['Perth', 'Fremantle', 'Rockingham', 'Bunbury', 'Kalgoorlie', 'Mandurah', 'Geraldton', 'Albany', 'Broome', 'Karratha'],
      'South Australia': ['Adelaide', 'Mount Gambier', 'Port Augusta', 'Port Pirie', 'Whyalla', 'Murray Bridge', 'Gawler', 'Port Lincoln', 'Glenelg', 'Hahndorf'],
      'Tasmania': ['Hobart', 'Launceston', 'Devonport', 'Burnie', 'Ulverstone', 'Wynyard', 'George Town', 'Penguin', 'Deloraine', 'Queenstown']
    },
    streetTypes: ['Street', 'Road', 'Avenue', 'Boulevard', 'Drive', 'Lane', 'Court', 'Place', 'Parade', 'Crescent', 'Way', 'Circuit'],
    landmarks: ['Near Shopping Centre', 'Opposite Park', 'Next to School', 'Behind Hospital', 'Near Station', 'Close to Beach', 'Near Library', 'Opposite Bank', 'Next to Café', 'Near Sports Club']
  },
  
  Germany: {
    states: ['Baden-Württemberg', 'Bavaria', 'Berlin', 'Brandenburg', 'Bremen', 'Hamburg', 'Hesse', 'Lower Saxony', 'Mecklenburg-Vorpommern', 'North Rhine-Westphalia', 'Rhineland-Palatinate', 'Saarland', 'Saxony', 'Saxony-Anhalt', 'Schleswig-Holstein', 'Thuringia'],
    cities: {
      'Bavaria': ['Munich', 'Nuremberg', 'Augsburg', 'Regensburg', 'Würzburg', 'Ingolstadt', 'Fürth', 'Erlangen', 'Bamberg', 'Bayreuth'],
      'North Rhine-Westphalia': ['Cologne', 'Düsseldorf', 'Dortmund', 'Essen', 'Duisburg', 'Bonn', 'Münster', 'Bielefeld', 'Aachen', 'Mönchengladbach'],
      'Baden-Württemberg': ['Stuttgart', 'Karlsruhe', 'Mannheim', 'Freiburg', 'Heidelberg', 'Heilbronn', 'Ulm', 'Pforzheim', 'Reutlingen', 'Ludwigsburg'],
      'Hesse': ['Frankfurt', 'Wiesbaden', 'Kassel', 'Darmstadt', 'Offenbach', 'Hanau', 'Gießen', 'Marburg', 'Wetzlar', 'Fulda'],
      'Berlin': ['Berlin Mitte', 'Kreuzberg', 'Prenzlauer Berg', 'Charlottenburg', 'Schöneberg', 'Neukölln', 'Friedrichshain', 'Pankow', 'Tempelhof', 'Wedding'],
      'Hamburg': ['Hamburg Mitte', 'Altona', 'Eimsbüttel', 'Hamburg-Nord', 'Wandsbek', 'Bergedorf', 'Harburg', 'Barmbek', 'Rothenburgsort', 'LokalTeam'],
      'Lower Saxony': ['Hanover', 'Braunschweig', 'Oldenburg', 'Osnabrück', 'Wolfsburg', 'Göttingen', 'Hildesheim', 'Salzgitter', 'Delmenhorst', 'Lüneburg']
    },
    streetTypes: ['Straße', 'Weg', 'Platz', 'Allee', 'Ring', 'Damm', 'Steig', 'Pfad', 'Gasse', 'Berg', 'Wald', 'Feld'],
    landmarks: ['Near Bahnhof', 'Opposite Kirche', 'Next to Schule', 'Behind Krankenhaus', 'Near Stadtpark', 'Close to Bibliothek', 'Near Einkaufszentrum', 'Opposite Bank', 'Next to Restaurant', 'Near U-Bahn']
  },
  
  Singapore: {
    districts: ['Central', 'North', 'South', 'East', 'West'],
    cities: {
      'Central': ['Singapore City', 'Outram', 'Bukit Merah', 'Rochor', 'Newton', 'Orchard', 'River Valley', 'Tanglin', 'Marine Parade', 'Geylang'],
      'North': ['Woodlands', 'Yishun', 'Sembawang', 'Ang Mo Kio', 'Bishan', 'Toa Payoh', 'Serangoon', 'Hougang', 'Sengkang', 'Punggol'],
      'South': ['Queenstown', 'Bukit Batok', 'Bukit Panjang', 'Clementi', 'Jurong East', 'Jurong West', 'Choa Chu Kang', 'Pioneer', 'Tuas', 'Pek Kiong'],
      'East': ['Bedok', 'Changi', 'Pasir Ris', 'Tampines', 'Kallang', 'Geylang', 'Eunos', 'Macpherson', 'Kaki Bukit', 'Simei'],
      'West': ['Choa Chu Kang', 'Tengah', 'Jurong West', 'Jurong East', 'Bukit Batok', 'Bukit Panjang', 'Clementi', 'Pioneer', 'Tuas', 'Gek Poh']
    },
    streetTypes: ['Road', 'Street', 'Avenue', 'Lane', 'Drive', 'Boulevard', 'Close', 'Crescent', 'Place', 'Walk'],
    landmarks: ['Near MRT Station', 'Opposite Shopping Mall', 'Next to Hawker Centre', 'Behind Park', 'Near School', 'Close to Hospital', 'Near Library', 'Opposite Bank', 'Next to Restaurant', 'Near Bus Stop']
  },
  
  UAE: {
    emirates: ['Abu Dhabi', 'Dubai', 'Sharjah', 'Ajman', 'Umm Al Quwain', 'Ras Al Khaimah', 'Fujairah'],
    cities: {
      'Abu Dhabi': ['Abu Dhabi City', 'Al Ain', 'Al Dhafra', 'Mussafah', 'Khalifa City', 'Mohammed Bin Zayed City', 'Saadiyat Island', 'Yas Island', 'Reem Island', 'Al Reem'],
      'Dubai': ['Deira', 'Bur Dubai', 'Marina', 'JBR', 'Downtown', 'Business Bay', 'Palm Jumeirah', 'Jumeirah', 'Al Barsha', 'Silicon Oasis', 'International City', 'Sports City', 'DIFC', 'Sheikh Zayed Road'],
      'Sharjah': ['Sharjah City', 'Al Majaz', 'Al Qasba', 'Muweilah', 'Al Nahda', 'Al Gharb', 'Al Shuwaiheen', 'Al Rolla', 'Abu Shagara', 'Khalid Lagoon'],
      'Ajman': ['Ajman City', 'Masfout', 'Manama', 'Al Hamidiya', 'Al Juwaiza', 'Al Helio', 'Emirates City', 'Garden City'],
      'Umm Al Quwain': ['Umm Al Quwain City', 'Falaj Al Mualla', 'Al Raafah'],
      'Ras Al Khaimah': ['Ras Al Khaimah City', 'Al Jazirah', 'Khor Khwair', 'Shaam', 'Digdaga'],
      'Fujairah': ['Fujairah City', 'Khor Fakkan', 'Dibba', 'Murabba', 'Al Bidya']
    },
    streetTypes: ['Street', 'Road', 'Avenue', 'Boulevard', 'Lane', 'Drive', 'Square', 'Alley', 'Park', 'Garden'],
    landmarks: ['Near Mall', 'Opposite Mosque', 'Next to Hotel', 'Behind Marina', 'Near Beach', 'Close to Park', 'Near Metro', 'Opposite Bank', 'Next to Restaurant', 'Near Hospital']
  }
};

const streetNames = {
  India: ['Mahatma Gandhi', 'Nehru', 'Subhas Chandra Bose', 'Jawaharlal Nehru', 'Swami Vivekananda', 'Dr. Babu Rajendra Prasad', 'Dr. B. R. Ambedkar', 'Sardar Patel', 'Lal Bahadur Shastri', 'Morarji Desai'],
  USA: ['Main', 'Oak', 'Maple', 'Cedar', 'Pine', 'Elm', 'Washington', 'Lincoln', 'Jefferson', 'Madison', 'Park', 'Lake', 'River', 'Hill', 'Forest'],
  UK: ['High', 'Church', 'Station', 'Mill', 'Bridge', 'New', 'Old', 'School', 'Market', 'Queen', 'King', 'Victoria', 'Albert', 'George', 'William'],
  Canada: ['Main', 'Queen', 'King', 'Oak', 'Maple', 'Pine', 'Cedar', 'Elm', 'Park', 'Lake', 'River', 'Hill', 'Bay', 'Valley', 'Spring'],
  Australia: ['Main', 'Queen', 'King', 'Victoria', 'Albert', 'George', 'Park', 'Beach', 'Harbor', 'River', 'Hill', 'Valley', 'Ocean', 'Bay', 'Sunset'],
  Germany: ['Haupt', 'Ring', 'Berg', 'Wald', 'Feld', 'Wiese', 'Garten', 'Park', 'Platz', 'Allee', 'Sommer', 'Winter', 'Frühling', 'Herbst', 'Wasser'],
  Singapore: ['Orchid', 'Jasmine', 'Rose', 'Lily', 'Daisy', 'Tulip', 'Iris', 'Violet', 'Lotus', 'Peony', 'Sakura', 'Marigold', 'Carnation', 'Azalea', 'Camellia'],
  UAE: ['Zayed', 'Khalifa', 'Mohammed', 'Ahmed', 'Sultan', 'Omar', 'Ali', 'Hassan', 'Salem', 'Rashid', 'Maktoum', 'Butti', 'Saeed', 'Khalfan', 'Hur']
};

function randomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateHouseNumber() {
  return randomInt(1, 999).toString();
}

function generatePostalCode(country) {
  const formats = {
    India: () => `${randomInt(100000, 999999)}`,
    USA: () => `${randomInt(10000, 99999)}`,
    UK: () => `${randomElement(['SW', 'NW', 'SE', 'NE', 'EC', 'WC', 'W1', 'E1', 'N1', 'S1', 'G1', 'M1', 'LS', 'BT', 'AB'])}${randomInt(1, 99)} ${randomInt(1, 99)}`,
    Canada: () => `${randomElement(['A', 'B', 'C', 'E', 'G', 'H', 'J', 'K', 'L', 'M', 'N', 'P', 'R', 'S', 'T', 'V', 'X', 'Y'])}${randomInt(1, 9)}${randomElement(['A', 'B', 'C', 'E', 'G', 'H', 'J', 'K', 'L', 'M', 'N', 'P', 'R', 'S', 'T', 'V', 'X', 'Y'])} ${randomInt(1, 9)}${randomElement(['A', 'B', 'C', 'E', 'G', 'H', 'J', 'K', 'L', 'M', 'N', 'P', 'R', 'S', 'T', 'V', 'X', 'Y'])}${randomInt(1, 9)}`,
    Australia: () => `${randomInt(2000, 9999)}`,
    Germany: () => `${randomInt(10000, 99999)}`,
    Singapore: () => `${randomInt(100000, 999999)}`,
    UAE: () => `${randomInt(1, 99999)}`
  };
  return (formats[country] || formats.USA)();
}

function generateAddress(country = 'USA') {
  const countryData = addressData[country];
  if (!countryData) {
    return generateAddress('USA');
  }

  const houseNumber = generateHouseNumber();
  const streetName = randomElement(streetNames[country] || streetNames.USA);
  const streetType = randomElement(countryData.streetTypes);
  const street = `${houseNumber} ${streetName} ${streetType}`;
  
  const area = randomElement(countryData.localityPrefixes || ['Main']) + ' ' + randomElement(countryData.streetTypes || ['Area']);
  
  let cities, city;
  if (country === 'UK') {
    cities = countryData.cities[randomElement(Object.keys(countryData.cities))];
    city = randomElement(cities);
  } else if (country === 'UAE' || country === 'Singapore' || country === 'Germany') {
    const region = randomElement(Object.keys(countryData.cities));
    cities = countryData.cities[region];
    city = randomElement(cities);
  } else {
    const region = countryData.states ? randomElement(countryData.states) : randomElement(Object.keys(countryData.cities));
    if (countryData.cities && countryData.cities[region]) {
      city = randomElement(countryData.cities[region]);
    } else {
      city = randomElement(Object.values(countryData.cities).flat());
    }
  }
  
  let stateOrRegion;
  if (country === 'India') {
    stateOrRegion = randomElement(countryData.states);
  } else if (country === 'UK') {
    stateOrRegion = randomElement(countryData.counties);
  } else if (country === 'Canada') {
    stateOrRegion = randomElement(countryData.provinces);
  } else if (country === 'Australia') {
    stateOrRegion = randomElement(countryData.states);
  } else if (country === 'Germany') {
    stateOrRegion = randomElement(countryData.states);
  } else if (country === 'UAE') {
    stateOrRegion = randomElement(countryData.emirates);
  } else if (country === 'Singapore') {
    stateOrRegion = randomElement(countryData.districts);
  } else if (country === 'USA') {
    stateOrRegion = randomElement(countryData.states);
  }
  
  const landmark = randomElement(countryData.landmarks);
  const postalCode = generatePostalCode(country);
  
  const fullAddress = country === 'India' 
    ? `${houseNumber}, ${area}, ${city}, ${stateOrRegion} - ${postalCode}`
    : country === 'UK'
    ? `${street}\n${area}\n${city}\n${stateOrRegion}\n${postalCode}`
    : country === 'UAE'
    ? `${street}\n${area}\n${city}\n${stateOrRegion}\nUnited Arab Emirates`
    : `${street}\n${area}\n${city}, ${stateOrRegion} ${postalCode}`;
  
  return {
    houseNumber,
    street,
    area,
    landmark,
    city,
    state: stateOrRegion,
    country,
    postalCode,
    fullAddress
  };
}

function generateAddresses(count, country = 'USA') {
  return Array(count).fill(null).map(() => generateAddress(country));
}

export {
  generateAddress,
  generateAddresses,
  generateHouseNumber,
  generatePostalCode,
  addressData
};
