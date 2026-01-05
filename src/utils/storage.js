// Mock employee data
export const MOCK_EMPLOYEES = [
  {
    id: 1,
    fullName: "Sarah Anderson",
    gender: "Female",
    dob: "1990-05-15",
    state: "California",
    profileImage: null,
    isActive: true
  },
  {
    id: 2,
    fullName: "Michael Chen",
    gender: "Male",
    dob: "1988-08-22",
    state: "New York",
    profileImage: null,
    isActive: true
  },
  {
    id: 3,
    fullName: "Emily Rodriguez",
    gender: "Female",
    dob: "1992-11-30",
    state: "Texas",
    profileImage: null,
    isActive: false
  },
  {
    id: 4,
    fullName: "James Williams",
    gender: "Male",
    dob: "1985-03-10",
    state: "Florida",
    profileImage: null,
    isActive: true
  },
  {
    id: 5,
    fullName: "Priya Sharma",
    gender: "Female",
    dob: "1995-07-18",
    state: "Illinois",
    profileImage: null,
    isActive: true
  }
];


export const StorageHelper = {
  getEmployees: () => {
    const stored = localStorage.getItem('employees');
    return stored ? JSON.parse(stored) : MOCK_EMPLOYEES;
  },
  
  saveEmployees: (employees) => {
    localStorage.setItem('employees', JSON.stringify(employees));
  },
  
  isLoggedIn: () => {
    return localStorage.getItem('isLoggedIn') === 'true';
  },
  
  login: () => {
    localStorage.setItem('isLoggedIn', 'true');
  },
  
  logout: () => {
    localStorage.setItem('isLoggedIn', 'false');
  }
};

// US States
export const STATES = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado",
  "Connecticut", "Delaware", "Florida", "Georgia", "Hawaii", "Idaho",
  "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana",
  "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota",
  "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada",
  "New Hampshire", "New Jersey", "New Mexico", "New York",
  "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon",
  "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota",
  "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington",
  "West Virginia", "Wisconsin", "Wyoming"
];
