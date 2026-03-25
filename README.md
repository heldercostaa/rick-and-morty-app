# 🎬 Episode Characters Viewer (Frontend)

A simple, clean, and modern React + TypeScript frontend built with Vite that allows you to explore characters from any episode using a custom API.

---

## ✨ Features

- 🔍 Search characters by episode number
- 🪟 Click on a character to open a **modal with more details**
- ⚠️ Graceful error handling (API + validation)
- ⏳ Loading states for better UX

---

## 🧱 Tech Stack

- **React**
- **TypeScript**
- **Vite**
- Native Fetch API
- Inline styling (no CSS frameworks)

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/heldercostaa/rick-and-morty-app.git
cd rick-and-morty-app
```

---

### 2. Install dependencies

```bash
npm install
```

---

### 3. Run the app

```bash
npm run dev
```

The app will be available at:

```
http://localhost:5173
```

---

## 🔌 API Integration

This frontend connects to a local backend API:

```
Base URL: http://localhost:3333
```

### Endpoint used:

```
GET /episode-characters/:id
```

### Example:

```
http://localhost:3333/episode-characters/1
```

---

## 📦 API Response Shape

```ts
{
  characters: [
    {
      id: number;
      name: string;
      status: string;
      species: string;
      type: string;
      gender: string;
      origin: {
        name: string;
        url: string;
      };
      location: {
        name: string;
        url: string;
      };
      image: string;
      episode: string[];
      url: string;
      created: string;
    }
  ];
}
```

---

## 🎨 UI Overview

### 🔎 Search

- Enter an episode number
- Validates input before calling the API

### 🧾 Character Grid

- Responsive layout
- Status badges:
  - 🟢 Alive
  - 🔴 Dead
  - ⚪ Unknown

### 🪟 Character Modal

- Opens on card click
- Displays:
  - Full image
  - Species / type
  - Gender
  - Origin
  - Location
  - Episode count
