# Personal Task Manager 📝

A comprehensive and modern task management application built with React, Redux Toolkit, and Tailwind CSS. This application provides a complete solution for managing personal tasks with authentication, filtering, and persistent storage.

## 🚀 Features

### Authentication & Routing

- **Login Page** (`/login`) - User authentication with form validation
- **Protected Dashboard** (`/dashboard`) - Accessible only after login
- **React Router** - Seamless navigation with route protection
- **Automatic redirection** - Redirects to login if accessing dashboard without auth

### State Management

- **Redux Toolkit** - Efficient state management for auth and tasks
- **Persistent Storage** - All data persists in localStorage
- **Optimistic Updates** - Immediate UI feedback for better UX

### Task Management

- **CRUD Operations** - Create, Read, Update, Delete tasks
- **Task Properties**:
  - Title and description
  - Priority levels (Low, Medium, High)
  - Completion status
  - Creation timestamp
  - API source indicator
- **Task Filtering** - Filter by All, Completed, or Pending tasks
- **Smart Sorting** - Auto-sort by completion status, priority, and date

### UI & Experience

- **Tailwind CSS** - Modern, responsive design
- **shadcn/ui Components** - High-quality, accessible UI components
- **Radix UI Primitives** - Unstyled, accessible components
- **Lucide React Icons** - Beautiful, consistent iconography
- **React Hot Toast** - Real-time toast notifications
- **Loading States** - Smooth loading indicators
- **Form Validation** - Comprehensive input validation
- **Responsive Design** - Works perfectly on all device sizes
- **Confirmation Dialogs** - Safe delete operations with user confirmation

### Data Integration

- **JSONPlaceholder API** - Loads initial tasks from external API
- **Hybrid Data** - Combines API data with user-created tasks
- **Offline Support** - Works without internet after initial load

## 🛠️ Technology Stack

- **Frontend Framework**: React 19.1.1
- **State Management**: Redux Toolkit + React Redux
- **Routing**: React Router DOM
- **Styling**: Tailwind CSS 4.x + shadcn/ui components
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **Build Tool**: Vite 7.x
- **Package Manager**: npm

## 📦 Installation & Setup

1. **Clone the repository** (if needed):

   ```bash
   git clone <repository-url>
   cd personal-task-manager
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Start the development server**:

   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to `http://localhost:5173`

## 🎨 UI Components

This project uses **shadcn/ui** - a collection of beautifully designed, accessible, and customizable components built with Radix UI and Tailwind CSS. The components include:

- **Form Elements**: Input, Label, Textarea, Select, Checkbox
- **Layout Components**: Card, Alert, Badge
- **Interactive Elements**: Button with variants and sizes
- **Utility Classes**: Custom styling utilities in `lib/utils.js`

All components are fully customizable and follow modern design principles with proper accessibility support.

## 🎯 How to Use

### Login

1. Navigate to `http://localhost:5173` (automatically redirects to `/login`)
2. Enter any username (minimum 3 characters)
3. Enter any password (minimum 4 characters)
4. Click "Sign In" to access the dashboard

### Dashboard Features

#### Adding Tasks

1. Fill in the task form at the top of the dashboard
2. Enter a title (minimum 3 characters)
3. Enter a description (minimum 5 characters)
4. Select priority level (Low, Medium, High)
5. Click "Add Task"

#### Managing Tasks

- **Mark Complete/Incomplete**: Click the circle icon next to any task
- **Edit Tasks**: Click the edit icon (only available for incomplete tasks)
- **Delete Tasks**: Click the trash icon and confirm deletion

#### Filtering Tasks

Use the filter buttons to view:

- **All Tasks**: Shows every task
- **Pending**: Shows only incomplete tasks
- **Completed**: Shows only completed tasks

#### Task Statistics

View real-time statistics at the bottom of the task list:

- Total number of tasks
- Number of completed tasks
- Number of pending tasks

## 🏗️ Project Structure

```
src/
├── components/
│   ├── ConfirmDialog.jsx       # Confirmation dialog for delete actions
│   ├── DashboardHeader.jsx     # Top navigation with user info and logout
│   ├── ProtectedRoute.jsx      # Route protection component
│   ├── TaskFilter.jsx          # Filter buttons for task display
│   ├── TaskForm.jsx           # Form for adding/editing tasks
│   ├── TaskItem.jsx           # Individual task display component
│   └── TaskList.jsx           # List container for all tasks
├── pages/
│   ├── DashboardPage.jsx      # Main dashboard with all task features
│   └── LoginPage.jsx          # Authentication page
├── store/
│   ├── store.js               # Redux store configuration
│   └── slices/
│       ├── authSlice.js       # Authentication state management
│       └── tasksSlice.js      # Tasks state management
├── assets/
│   └── react.svg              # React logo asset
├── App.jsx                    # Main app component with routing
├── main.jsx                   # Application entry point
└── App.css                    # Custom styles and animations
```

### Additional Project Files

```
components/
└── ui/                        # shadcn/ui components
    ├── alert.jsx
    ├── badge.jsx
    ├── button.jsx
    ├── card.jsx
    ├── checkbox.jsx
    ├── input.jsx
    ├── label.jsx
    ├── select.jsx
    └── textarea.jsx
lib/
└── utils.js                   # Utility functions for styling
components.json                # shadcn/ui configuration
jsconfig.json                 # JavaScript project configuration
vite.config.js                # Vite build configuration
eslint.config.js              # ESLint configuration
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 💾 Data Persistence

The application automatically saves and loads data using localStorage:

- **Authentication state** - Login status and user information
- **Tasks** - All tasks including user-created and API-loaded tasks
- **Automatic cleanup** - Data is cleared on logout

## 🌟 Key Features Breakdown

### Authentication System

- Form validation with real-time error feedback
- Persistent login state across browser sessions
- Secure logout with data cleanup
- Protected routes with automatic redirection

### Task Management

- Rich task objects with multiple properties
- Priority-based visual indicators
- Completion state toggling
- Inline editing capabilities
- Soft delete with confirmation

### User Experience

- Toast notifications for all major actions
- Loading states for async operations
- Responsive design for all screen sizes
- Intuitive iconography throughout
- Smooth animations and transitions

### Performance Optimizations

- Redux Toolkit for efficient state updates
- React hooks for optimal re-rendering
- localStorage for instant data access
- Lazy loading for better initial performance

## 🎨 Design Philosophy

The application follows modern design principles:

- **Clean and minimal** - Focus on functionality without clutter
- **Consistent spacing** - Uniform margins and padding throughout
- **Color-coded priorities** - Visual indicators for task importance
- **Accessible interactions** - Clear buttons and intuitive workflows
- **Professional appearance** - Business-ready styling with Tailwind CSS

## 🚦 Getting Started Tips

1. **Demo Login**: Use any username/password that meets the minimum requirements
2. **Initial Tasks**: The app loads sample tasks from JSONPlaceholder API
3. **Data Persistence**: Your tasks automatically save and persist between sessions
4. **Mobile Friendly**: The app works great on phones and tablets
5. **Toast Notifications**: Watch for notifications confirming your actions

## 🔮 Future Enhancements

Potential improvements for the application:

- Task due dates and reminders
- Task categories and tags
- Drag-and-drop task reordering
- Search and advanced filtering
- Data export functionality
- Multi-user support
- Real-time collaboration
- Mobile app version

---

**Enjoy managing your tasks efficiently! 🎯**
