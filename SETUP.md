# Setup Instructions

## Installation Steps

Due to some node_modules permission issues when accessing WSL from Windows, follow these steps:

### Option 1: Install from WSL Terminal (Recommended)

1. Open WSL terminal (Ubuntu)
2. Navigate to the project directory:
   ```bash
   cd ~/taskmanagement_assegement
   ```

3. Remove existing node_modules (if any):
   ```bash
   rm -rf node_modules package-lock.json
   ```

4. Install dependencies:
   ```bash
   npm install
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

6. Open your browser and navigate to the URL shown (typically http://localhost:5173)

### Option 2: Install from Windows PowerShell

If you prefer to use Windows PowerShell, you may need to run it as Administrator:

1. Open PowerShell as Administrator
2. Navigate to the project:
   ```powershell
   cd "\\wsl.localhost\Ubuntu\home\bharat\taskmanagement_assegement"
   ```

3. Install dependencies:
   ```powershell
   npm install
   ```

4. Start the dev server:
   ```powershell
   npm run dev
   ```

## Troubleshooting

### Issue: Permission errors with node_modules

**Solution**: Use WSL terminal directly instead of accessing through Windows.

### Issue: @hello-pangea/dnd not found

**Solution**: Make sure to run `npm install` after updating package.json.

### Issue: Port already in use

**Solution**: Kill the process using the port or use a different port:
```bash
npm run dev -- --port 3000
```

## Verifying Installation

After running `npm install`, verify the installation:

```bash
npm list @hello-pangea/dnd
```

You should see the package listed with version 17.0.0 or higher.

## Project Structure

All source files have been created in the following structure:

```
src/
├── components/
│   ├── FilterButtons.jsx
│   ├── TaskForm.jsx
│   ├── TaskItem.jsx
│   ├── TaskList.jsx
│   └── ThemeToggle.jsx
├── context/
│   ├── TaskContext.jsx
│   └── ThemeContext.jsx
├── hooks/
│   └── useLocalStorage.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Next Steps

Once the server is running:

1. Test adding tasks
2. Test marking tasks as complete
3. Test deleting tasks
4. Test filtering (All/Completed/Pending)
5. Test drag and drop reordering
6. Test dark/light mode toggle
7. Refresh the page to verify localStorage persistence

## Deployment

To build for production:

```bash
npm run build
```

The build output will be in the `dist/` folder, ready for deployment to any static hosting service (Netlify, Vercel, GitHub Pages, etc.).
