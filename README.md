#  Advanced Task Manager App

A modern, feature-rich task management application built with React, showcasing advanced React patterns, performance optimizations, and modern UI/UX design principles.

![React](https://img.shields.io/badge/React-19.1.1-blue)
![Vite](https://img.shields.io/badge/Vite-7.1.7-purple)
![License](https://img.shields.io/badge/License-MIT-green)

##  Features

### Basic Functionality
- ✅ **Add Tasks** - Create new tasks with validation
- ✅ **Mark as Completed** - Toggle task completion status
- ✅ **Delete Tasks** - Remove individual tasks
- ✅ **Filter Tasks** - View All, Completed, or Pending tasks
- ✅ **Persistent Storage** - Tasks saved to Local Storage

### Advanced React Features
- 🎣 **Custom Hooks** - `useLocalStorage` hook for state persistence
- 🌐 **Context API** - Global state management without prop drilling
- ⚡ **Performance Optimization** - `React.memo`, `useCallback`, `useMemo`
- ✔️ **Form Validation** - Prevents empty and invalid task submissions

### UI/UX Features
- 🌓 **Dark/Light Mode** - Theme toggle with smooth transitions
- 🎨 **Modern Design** - Clean, professional interface
- 📱 **Responsive Design** - Mobile-first approach
- 🎭 **Smooth Animations** - CSS transitions for all interactions
- 🎯 **Drag & Drop** - Reorder tasks with @hello-pangea/dnd
- ♿ **Accessibility** - ARIA labels, keyboard navigation, screen reader support

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd taskmanagement_assegement
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
taskmanagement_assegement/
├── src/
│   ├── components/          # React components
│   │   ├── TaskForm.jsx     # Task input form with validation
│   │   ├── TaskItem.jsx     # Individual task item
│   │   ├── TaskList.jsx     # Task list with drag-and-drop
│   │   ├── FilterButtons.jsx # Filter controls
│   │   └── ThemeToggle.jsx  # Theme switcher
│   ├── context/             # React Context providers
│   │   ├── TaskContext.jsx  # Task state management
│   │   └── ThemeContext.jsx # Theme state management
│   ├── hooks/               # Custom React hooks
│   │   └── useLocalStorage.js # Local storage hook
│   ├── App.jsx              # Main app component
│   ├── App.css              # Component styles
│   ├── index.css            # Global styles
│   └── main.jsx             # App entry point
├── public/                  # Static assets
├── index.html               # HTML template
├── package.json             # Dependencies and scripts
├── vite.config.js           # Vite configuration
└── README.md                # Project documentation
```

## 🛠️ Technologies Used

### Core
- **React 19.1.1** - UI library
- **Vite 7.1.7** - Build tool and dev server

### Libraries
- **@hello-pangea/dnd** - Drag and drop functionality
- **React Context API** - State management
- **Local Storage API** - Data persistence

### Development Tools
- **ESLint** - Code linting
- **Vite Plugin React** - Fast refresh

##  Key Implementation Details

### Custom Hooks

#### `useLocalStorage`
A custom hook that synchronizes React state with localStorage:
- Automatic persistence on state changes
- Handles JSON serialization/deserialization
- Listens for storage events across tabs
- Error handling for storage operations

### Context API

#### `TaskContext`
Manages all task-related operations:
- Add, toggle, delete tasks
- Reorder tasks (drag & drop)
- Clear completed tasks
- Optimized with `useCallback` and `useMemo`

#### `ThemeContext`
Handles theme switching:
- Light/dark mode toggle
- Persists theme preference
- Smooth transitions

### Performance Optimizations

1. **React.memo** - Prevents unnecessary re-renders of components
2. **useCallback** - Memoizes callback functions
3. **useMemo** - Memoizes computed values (filtered tasks, counts)
4. **Code Splitting** - Component-based code organization

### Form Validation

- Prevents empty task submission
- Minimum character length requirement
- Real-time error feedback
- Visual error indicators with animations

### Responsive Design

- Mobile-first CSS approach
- Breakpoints: 640px (mobile), 1024px (tablet)
- Touch-friendly interface
- Adaptive layouts

### Accessibility Features

- Semantic HTML elements
- ARIA labels and roles
- Keyboard navigation support
- Focus visible indicators
- Screen reader friendly
- Reduced motion support

##  Theming

The app supports both light and dark themes with:
- CSS custom properties for easy customization
- Smooth color transitions
- Persistent theme selection
- System preference detection

### Color Palette

**Light Theme:**
- Primary: #f5f7fa
- Accent: #4299e1
- Success: #48bb78
- Danger: #f56565

**Dark Theme:**
- Primary: #1a202c
- Accent: #63b3ed
- Success: #68d391
- Danger: #fc8181

## Testing the App

### Manual Testing Checklist

- [ ] Add a new task
- [ ] Mark task as completed
- [ ] Delete a task
- [ ] Filter by All/Completed/Pending
- [ ] Drag and drop to reorder tasks
- [ ] Toggle dark/light mode
- [ ] Refresh page (data persists)
- [ ] Test on mobile device
- [ ] Test keyboard navigation
- [ ] Clear completed tasks

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

##  Contributing

This is an assignment project, but suggestions are welcome!

##  License

MIT License - feel free to use this project for learning purposes.

##  Author

Created as part of an Advanced Task Manager App assignment.

##  Acknowledgments

- React team for the amazing library
- Vite team for the blazing-fast build tool
- @hello-pangea/dnd for the drag-and-drop functionality
- The open-source community

---

**Built with ❤️ using React, Context API, Local Storage, and Drag & Drop**
