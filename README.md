# 🏦 Partner Portal (Bank) - React POC

This is the **Partner Portal** React application that simulates a bank website.  
Users can enter their basic details and select an insurance type (Car, Travel, Life).  
When they do, the app securely hands over user data to the **Insurance Provider App** using `window.postMessage()`.

---

## 🚀 Tech Stack
- React 19.2 (Create React App)
- Material UI 6
- React Router DOM 7
- ES Modules + JSX
- PostMessage-based cross-origin communication

---

## 🧠 How It Works
1. The user fills basic details on the partner page.
2. On clicking an insurance type button, the app:
   - Opens the **Insurance Provider** app (`http://localhost:3001`) in a new tab.
   - Sends user details via `window.postMessage()`.
3. The **Insurance Provider** app validates and continues from its second page automatically.
