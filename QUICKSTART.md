# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies

Open your WSL terminal and run:

```bash
cd ~/taskmanagement_assegement
npm install
```

### Step 2: Start Development Server

```bash
npm run dev
```

### Step 3: Open in Browser

Navigate to: **http://localhost:5173**

That's it! 🎉

---

## 🎯 What You'll See

### Main Features to Try:

1. **Add a Task**
   - Type in the input field
   - Click "Add Task" or press Enter
   - Task appears in the list

2. **Complete a Task**
   - Click the checkbox next to any task
   - Task gets strikethrough and faded

3. **Delete a Task**
   - Click the × button on any task
   - Task is removed

4. **Filter Tasks**
   - Click "All" to see all tasks
   - Click "Pending" to see incomplete tasks
   - Click "Completed" to see finished tasks

5. **Reorder Tasks**
   - Click and drag the ⋮⋮ handle
   - Drop task in new position

6. **Toggle Theme**
   - Click the 🌙/☀️ button in the header
   - Switch between dark and light modes

7. **Persistence**
   - Refresh the page
   - All your tasks and theme are saved!

---

## 📱 Mobile Testing

To test on mobile:

1. Find your local IP address:
   ```bash
   ip addr show | grep inet
   ```

2. Start the dev server with host flag:
   ```bash
   npm run dev -- --host
   ```

3. Access from your phone:
   ```
   http://YOUR_IP_ADDRESS:5173
   ```

---

## 🏗️ Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder.

Preview the production build:

```bash
npm run preview
```

---

## 🐛 Troubleshooting

### Issue: npm install fails
**Solution**: Make sure you're in WSL terminal, not Windows PowerShell

### Issue: Port 5173 already in use
**Solution**: 
```bash
npm run dev -- --port 3000
```

### Issue: Changes not reflecting
**Solution**: 
- Hard refresh: Ctrl+Shift+R (Windows/Linux) or Cmd+Shift+R (Mac)
- Clear localStorage: Open DevTools → Application → Local Storage → Clear

---

## 📚 Learn More

- See **README.md** for full documentation
- See **ASSIGNMENT_CHECKLIST.md** for feature list
- See **SETUP.md** for detailed setup instructions

---

## 💡 Pro Tips

1. **Keyboard Shortcuts**
   - Tab: Navigate between elements
   - Enter: Submit form
   - Space: Toggle checkbox

2. **Developer Tools**
   - F12: Open DevTools
   - Check Console for any errors
   - Check Application → Local Storage to see saved data

3. **Testing**
   - Try adding 10+ tasks to test scrolling
   - Try very long task names
   - Try drag and drop with many tasks
   - Test on different screen sizes

---

**Happy Task Managing! 📝✨**
