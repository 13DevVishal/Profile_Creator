# Profile Creator (React + Vite + Tailwind)

A simple web app to capture a profile image, preview it, fill a form (Name/Email/Phone), and submit to a mock API (`https://reqres.in/api/users`).

## 1) Prerequisites
- **Node.js 18+ (LTS recommended)** — check with:
  ```bash
  node -v
  npm -v
  ```

## 2) Install & Run
```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# Vite will print a Local URL (http://localhost:5173 by default).
```

## 3) Build & Preview (Production)
```bash
npm run build
npm run preview
```

## 4) What’s inside
- **Vite + React**
- **Tailwind CSS**
- **react-hook-form + zod** for validation
- **react-router-dom** for pages
- Pages:
  - Landing (`/`)
  - Create Profile (`/create`)
  - Success (`/success`)

## 5) Image Capture Notes
- The file input uses:
  ```html
  <input type="file" accept="image/*" capture="environment" />
  ```
  - On mobile browsers, this opens the camera.
  - On desktop, it opens the file picker (camera appears if supported).

## 6) API
- **POST** `https://reqres.in/api/users`
- Payload example:
  ```json
  {
    "name": "John",
    "email": "john@example.com",
    "phone": "+91 99999 99999",
    "image": "data:image/jpeg;base64,..."
  }
  ```

## 7) Testing checklist
- Desktop camera / Mobile camera / Gallery uploads
- Invalid types (only JPG/PNG allowed)
- Large file (>5MB) — should show an alert
- Loading state during submit
- Error modal if API fails
- Success page shows the submitted data and API response

---

Made on 2025-08-11.
