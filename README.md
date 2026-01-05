# Employee Management Dashboard - React.js

A modern, full-featured Employee Management Dashboard built with **React.js 18** featuring authentication, CRUD operations, advanced search & filtering, and a beautiful dark-themed UI.

![React](https://img.shields.io/badge/React-18.2-blue) ![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow) ![Status](https://img.shields.io/badge/Status-Complete-success)

##  Project Overview

This is a **proper React.js application** with component-based architecture, implementing a complete employee management system with authentication, full CRUD operations, real-time search/filtering, image uploads, and print functionality.

##  Key Features

### Authentication
-  Login page with form validation
-  Session management (localStorage)
-  Protected routes
-  Logout functionality

### Dashboard
-  Real-time statistics (Total, Active, Inactive employees)
-  Modern glassmorphism UI
-  Responsive sidebar navigation
-  Quick action buttons

### Employee Management (CRUD)
-  **Create**: Add new employees with image upload
-  **Read**: View employee list with details
-  **Update**: Edit employee information
-  **Delete**: Remove employees with confirmation

### Advanced Features
-  Real-time search by name
-  Filter by gender (Male, Female, Other)
-  Filter by status (Active/Inactive)
-  Combined filtering (all filters work together)
-  Quick toggle active/inactive status
-  Image upload with preview
-  Print all employees
-  Print individual employee details
-  Age calculation from DOB
-  Form validation
-  Empty state handling
-  Loading states

##  Tech Stack

**Core:**
- React.js 18.2 (Functional Components + Hooks)
- JavaScript (ES6+)
- HTML5 & CSS3

**State Management:**
- React Hooks (useState, useEffect)
- LocalStorage for persistence

**Styling:**
- Custom CSS with CSS Variables
- Glassmorphism design
- Responsive layouts (Flexbox & Grid)
- Smooth animations

**Fonts & Icons:**
- Syne (Display font)
- DM Sans (Body font)
- Font Awesome 6.4 (Icons)



##  Getting Started



2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

5. **Login with demo credentials**
   - Username: `admin`
   - Password: `admin123`



### Login
1. Enter username: `admin`
2. Enter password: `admin123`
3. Click "Sign In"


```javascript
localStorage.getItem('employees')
// Returns array of employee objects
[
  {
    id: 1,
    fullName: "Sarah Anderson",
    gender: "Female",
    dob: "1990-05-15",
    state: "California",
    profileImage: "data:image/jpeg;base64,...",
    isActive: true
  },
  // ... more employees
]
```

**Authentication:**
```javascript
localStorage.getItem('isLoggedIn')
// Returns "true" or "false"
```

### Sample Data
- 5 pre-loaded employees
- Mix of genders, ages, and states
- Some active, some inactive
- Ready for immediate testing
