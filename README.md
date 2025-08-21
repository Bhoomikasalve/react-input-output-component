# react-input-output-component
# React UI Assignment  

## 🚀 Project Setup  

### Prerequisites
- [Node.js](https://nodejs.org/) (>= 16.x recommended)  
- npm or yarn installed  

### Install dependencies
```bash
npm install
```

### Run the development server
```bash
npm run dev
```
Now open [http://localhost:5173](http://localhost:5173) in your browser.  

### Build for production
```bash
npm run build
```
This will generate an optimized build in the `dist/` folder.  

### Preview production build
```bash
npm run preview
```

---

## 📦 Deployment  

You can deploy the build (`dist/` folder) on any static hosting service:  

- **Vercel** (recommended):  
  ```bash
  npm install -g vercel
  vercel
  ```  

- **Netlify**:  
  ```bash
  npm install -g netlify-cli
  netlify deploy
  ```  

- **GitHub Pages**:  
  ```bash
  npm install gh-pages --save-dev
  npm run deploy
  ```

👉 **Live Demo**: [Deployed App Link](https://reactinputoutput.netlify.app/#)  

---

## 💡 Approach & Decisions  

- **Componentization**:  
  Built reusable UI components (`InputField`, `DataTable`, `Navbar`) for modular design.  

- **State Management**:  
  Used React hooks (`useState`, `useEffect`) for managing form input, Firestore sync, and table selection.  

- **Styling**:  
  - TailwindCSS for fast styling.  
  - Custom theme colors:  
    - `#FFA1B3` (soft pink)  
    - `#B0E1A2` (green)  
    - `#CBF5AF` (light lime)  
    - `#FAFFD6` (cream white)  
  - UI kept minimal, responsive, and clean.  

- **Data Handling**:  
  Integrated with Firebase Firestore for real-time user data.  
  - Users can be added via the form.  
  - Data updates live in the `DataTable`.  
  - Table supports row selection and empty/loading states.  

- **Extra UI polish**:  
  - Gradient navbar with branding.  
  - Alternating row colors & hover effects in tables.  
  - Rounded cards & shadows for modern UI feel.  

---

## 📂 Project Structure  
```
src/
 ├─ components/
 │   ├─ DataTable.tsx     # Reusable table component with selectable rows
 │   ├─ InputField.tsx    # Reusable form input
 │   ├─ Navbar.tsx        # Top navigation bar
 ├─ App.tsx               # Main app with Firebase integration
 ├─ firebase.ts           # Firebase config & Firestore reference
 └─ index.css             # Tailwind + custom styles
```

---

## 📸 Screenshots  

### 🔹 Navbar + Input Form  
![Navbar Screenshot](<img width="1304" height="185" alt="image" src="https://github.com/user-attachments/assets/c5b699e7-2d0e-48b6-9f3b-604be4a45033" />
)  

### 🔹 Data Table with Firebase Data  
![DataTable Screenshot](<img width="1305" height="483" alt="image" src="https://github.com/user-attachments/assets/507c1a30-842d-403a-a82a-52db58449e3e" />
)  

---
