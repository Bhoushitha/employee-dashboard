# Employee Management Dashboard - React.js

A modern, full-featured Employee Management Dashboard built with **React.js 18** featuring authentication, CRUD operations, advanced search & filtering, and a beautiful dark-themed UI.

![React](https://img.shields.io/badge/React-18.2-blue) ![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow) ![Status](https://img.shields.io/badge/Status-Complete-success)

## 🎯 Project Overview

This is a **proper React.js application** with component-based architecture, implementing a complete employee management system with authentication, full CRUD operations, real-time search/filtering, image uploads, and print functionality.

## ✨ Key Features

### Authentication
- ✅ Login page with form validation
- ✅ Session management (localStorage)
- ✅ Protected routes
- ✅ Logout functionality

### Dashboard
- ✅ Real-time statistics (Total, Active, Inactive employees)
- ✅ Modern glassmorphism UI
- ✅ Responsive sidebar navigation
- ✅ Quick action buttons

### Employee Management (CRUD)
- ✅ **Create**: Add new employees with image upload
- ✅ **Read**: View employee list with details
- ✅ **Update**: Edit employee information
- ✅ **Delete**: Remove employees with confirmation

### Advanced Features
- ✅ Real-time search by name
- ✅ Filter by gender (Male, Female, Other)
- ✅ Filter by status (Active/Inactive)
- ✅ Combined filtering (all filters work together)
- ✅ Quick toggle active/inactive status
- ✅ Image upload with preview
- ✅ Print all employees
- ✅ Print individual employee details
- ✅ Age calculation from DOB
- ✅ Form validation
- ✅ Empty state handling
- ✅ Loading states

## 🛠️ Tech Stack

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

## 📁 Project Structure

```
employee-dashboard-react/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/         # React Components
│   │   ├── Dashboard.js           # Main dashboard container
│   │   ├── Dashboard.css
│   │   ├── LoginPage.js           # Authentication page
│   │   ├── LoginPage.css
│   │   ├── Sidebar.js             # Navigation sidebar
│   │   ├── Sidebar.css
│   │   ├── StatsCards.js          # Statistics display
│   │   ├── StatsCards.css
│   │   ├── EmployeeTable.js       # Employee list table
│   │   ├── EmployeeTable.css
│   │   ├── EmployeeModal.js       # Add/Edit form modal
│   │   ├── EmployeeModal.css
│   │   ├── ConfirmationModal.js   # Delete confirmation
│   │   └── ConfirmationModal.css
│   ├── utils/
│   │   └── storage.js      # LocalStorage helpers & data
│   ├── App.js              # Main App component
│   ├── App.css             # App-level styles
│   ├── index.js            # React entry point
│   └── index.css           # Global styles
├── package.json            # Dependencies & scripts
├── .gitignore             # Git ignore rules
└── README.md              # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone or download the repository**
   ```bash
   git clone <repository-url>
   cd employee-dashboard-react
   ```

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

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## 📝 Available Scripts

```bash
npm start       # Run development server (localhost:3000)
npm run build   # Create production build
npm test        # Run tests
npm run eject   # Eject from Create React App (one-way operation)
```

## 💡 Usage Guide

### Login
1. Enter username: `admin`
2. Enter password: `admin123`
3. Click "Sign In"

### Managing Employees

**Add Employee:**
1. Click "Add Employee" button
2. Upload profile image (optional)
3. Fill in required fields (Name, Gender, DOB, State)
4. Set active status
5. Click "Add Employee"

**Edit Employee:**
1. Click the blue edit icon (pencil)
2. Modify fields as needed
3. Click "Update Employee"

**Delete Employee:**
1. Click the red delete icon (trash)
2. Confirm deletion in the popup

**Toggle Status:**
- Click the toggle switch to change Active/Inactive

### Search & Filter
1. **Search**: Type employee name in search box
2. **Gender Filter**: Select from dropdown
3. **Status Filter**: Select from dropdown
4. All filters work simultaneously

### Print
- **Print All**: Click "Print" button in header
- **Print Individual**: Click green print icon for specific employee

## 🎨 Component Architecture

### App.js
- Root component
- Manages authentication state
- Renders LoginPage or Dashboard based on auth status

### LoginPage
- Authentication form
- Form validation
- Loading states
- Session storage

### Dashboard
- Main container component
- Manages employee state
- Handles all CRUD operations
- Coordinates child components

### Sidebar
- Navigation menu
- User profile section
- Logout functionality

### StatsCards
- Displays employee statistics
- Real-time updates
- Animated cards

### EmployeeTable
- Displays employee list
- Sortable columns
- Action buttons (Edit, Delete, Print)
- Toggle status switch
- Empty state handling

### EmployeeModal
- Reusable form for Add/Edit
- Image upload with preview
- Form validation
- Error handling

### ConfirmationModal
- Delete confirmation dialog
- Prevents accidental deletions

## 🗄️ Data Management

### LocalStorage Structure

**Employees Data:**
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

## 🎯 Assignment Requirements ✅

### Step 1: Authentication ✓
- ✅ Login page with validation
- ✅ Mock authentication (admin/admin123)
- ✅ Redirect after login
- ✅ Protected dashboard access

### Step 2: Dashboard ✓
- ✅ Total employees count
- ✅ Active vs Inactive breakdown
- ✅ Employee table with all required columns
- ✅ Profile images
- ✅ Actions (Edit, Delete, Print)

### Employee Form ✓
- ✅ All required fields
- ✅ Image upload with preview
- ✅ Form validation
- ✅ Reusable for Add/Edit

### Search & Filter ✓
- ✅ Search by name
- ✅ Filter by gender
- ✅ Filter by status
- ✅ Combined filtering

### UI/UX ✓
- ✅ Modern, clean design
- ✅ Proper spacing & typography
- ✅ Pleasant color palette
- ✅ Loading & empty states
- ✅ Smooth animations

### Technical ✓
- ✅ React.js with proper components
- ✅ Clean code structure
- ✅ Reusable components
- ✅ Meaningful file organization

## 🎨 Design Decisions

### Why Dark Theme?
- Modern, professional aesthetic
- Reduces eye strain
- Makes colors pop
- Premium feel

### Why Component-Based?
- React best practices
- Reusability (e.g., modal for add/edit)
- Easier maintenance
- Clear separation of concerns

### Why LocalStorage?
- No backend required for demo
- Data persistence across sessions
- Fast performance
- Simple implementation

### Why Glassmorphism?
- Modern design trend
- Adds depth and dimension
- Premium visual appeal
- Subtle, not overwhelming

## 📱 Responsive Design

The application is fully responsive:

- **Desktop** (>1024px): Full layout with sidebar
- **Tablet** (768px-1024px): Adapted layouts
- **Mobile** (<768px): Stacked layout, hidden sidebar

## 🔐 Security Notes

⚠️ **This is a demonstration project** with mock authentication.

For production use, implement:
- Real backend API
- Secure authentication (JWT, OAuth)
- Password hashing (bcrypt)
- Input sanitization
- HTTPS only
- CSRF protection
- Rate limiting

## 🐛 Troubleshooting

**Dependencies not installing?**
```bash
npm install --legacy-peer-deps
```

**Port 3000 already in use?**
```bash
PORT=3001 npm start
```

**Images not persisting?**
- LocalStorage has ~5-10MB limit
- Use smaller images or external hosting

**Can't login?**
- Clear browser cache
- Use exact credentials: admin/admin123
- Check browser console for errors

## 🚀 Deployment

### Deploy to Netlify
```bash
npm run build
# Drag & drop build/ folder to netlify.com
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to GitHub Pages
```bash
npm install gh-pages
# Add to package.json scripts:
# "predeploy": "npm run build"
# "deploy": "gh-pages -d build"
npm run deploy
```

See full deployment guide in docs for more options.

## 📊 Project Statistics

- **React Components**: 8
- **Lines of Code**: ~1,900
- **Form Fields**: 6 per employee
- **Filter Options**: 3 combined
- **Pre-loaded Employees**: 5
- **US States in Dropdown**: 50
- **Features**: 20+

## 🧪 Testing Checklist

- [ ] Login with correct credentials
- [ ] Login with wrong credentials (see error)
- [ ] Add employee with image
- [ ] Add employee without image
- [ ] Submit empty form (see validation)
- [ ] Edit employee
- [ ] Delete employee (with confirmation)
- [ ] Search by name
- [ ] Filter by gender
- [ ] Filter by status
- [ ] Combine all filters
- [ ] Toggle employee status
- [ ] Print all employees
- [ ] Print single employee
- [ ] Refresh page (data persists)
- [ ] Logout and login again
- [ ] Test on mobile device

## 🎥 Screen Recording

For assignment submission, record a demo showing:
1. Login flow
2. Dashboard overview
3. Add employee (with image)
4. Edit employee
5. Delete employee
6. Search & filters
7. Toggle status
8. Print functionality
9. Responsive design
10. Data persistence

**Recommended tools:**
- OBS Studio (all platforms)
- Loom (browser extension)
- QuickTime (Mac)
- Xbox Game Bar (Windows)

## 🤝 Contributing

This is an assignment project, but suggestions are welcome!

## 📄 License

MIT License - Educational purposes

## 👨‍💻 Author

Created as part of a React.js assignment demonstrating:
- Modern React development
- Component architecture
- State management
- Form handling
- UI/UX design
- Responsive layouts

---

## 📞 Support

For questions:
- Check documentation in README
- Review component files for implementation details
- Open an issue on GitHub

---

**Demo Credentials:**
- Username: `admin`
- Password: `admin123`

**Note:** This application stores data locally in your browser. Data is not sent to any server.

---

### ⭐ Features Highlight

| Feature | Status | Description |
|---------|--------|-------------|
| Authentication | ✅ | Login/logout with session |
| CRUD Operations | ✅ | Full Create, Read, Update, Delete |
| Image Upload | ✅ | With preview & base64 storage |
| Search | ✅ | Real-time by employee name |
| Filters | ✅ | Gender + Status (combined) |
| Print | ✅ | All employees or individual |
| Validation | ✅ | Form inputs with error messages |
| Responsive | ✅ | Works on all screen sizes |
| Animations | ✅ | Smooth transitions throughout |
| Dark Theme | ✅ | Modern glassmorphism design |

---

**This is a TRUE React.js application** built with Create React App architecture, demonstrating professional React development practices.

🚀 **Ready to run, test, and deploy!**
