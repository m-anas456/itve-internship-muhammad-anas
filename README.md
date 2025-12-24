# ITVE Landing Page

## 📌 Project Overview

The **ITVE Landing Page** is a modern, responsive single-page website built for the *Institute of Technical & Vocational Education (ITVE)*.
It is designed to showcase the institute’s mission, programs, impact, and contact information in a visually engaging and user-friendly way.

The website uses smooth scrolling navigation, animated sections, and a clean layout to provide an intuitive user experience across all devices.

---

## 🛠️ Tech Stack Used

* **React (Vite)** – Frontend framework for building UI components
* **Tailwind CSS** – Utility-first CSS framework for styling
* **Lucide React** – Icon library
* **JavaScript (ES6+)**
* **HTML5**
* **Netlify** – Deployment & hosting
* **Git & GitHub** – Version control

---

## ▶️ How to Run Locally

### Prerequisites

* Node.js (LTS)
* npm
* Git

### Steps

1. **Clone the repository**

```bash
git clone https://github.com/USERNAME/REPOSITORY_NAME.git
```

2. **Navigate to the project folder**

```bash
cd itve-landing
```

3. **Install dependencies**

```bash
npm install
```

4. **Start the development server**

```bash
npm run dev
```

5. **Open in browser**

```
http://localhost:5173
```

---

## 🔄 Pagination / Navigation Approach

This project uses a **section-based pagination approach** instead of traditional page-based pagination.

### How it works:

* The site is a **single-page application (SPA)**.
* Each major section (`hero`, `about`, `purpose`, `stats`, etc.) has a unique `id`.
* Navigation is handled using:

  * `scrollIntoView()` for smooth scrolling
  * `IntersectionObserver` to detect the active section
* Side navigation dots and arrow buttons act as **pagination controls**, allowing users to move forward and backward between sections.

### Benefits:

* Smooth user experience
* Faster navigation (no page reloads)
* Ideal for landing pages and marketing websites

---

## 🎨 Key Design Decisions

* **Single-page layout**
  Keeps users engaged and reduces navigation complexity.

* **Mobile-first & responsive design**
  Tailwind CSS ensures the site works well on mobile, tablet, and desktop.

* **Gradient-based UI**
  Gradients are used to create a modern, energetic look aligned with educational branding.

* **Reusable components & icons**
  Lucide icons improve clarity and visual consistency.

* **Accessibility & readability**
  Large headings, clear contrast, and structured sections improve usability.

* **Performance-focused**
  Built with Vite for fast development and optimized production builds.

---

## 🚀 Deployment

The project is deployed on **Netlify** with continuous deployment support via GitHub.

