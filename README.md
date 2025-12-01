# 🚢 Offshore Management Dashboard

A lightweight React-based dashboard for managing **projects**, **reservoirs**, and **well targets**.  
This project was built as part of a technical challenge and focuses on clean architecture, reusable components, and a simple but efficient UI.

---

## 🚀 Tech Stack

- **React + TypeScript**
- **Vite**
- **Node.js +20**
- **TailwindCSS**
- **React Query (TanStack Query)**
- **React Hook Form**
- **React Router DOM**
- **Axios**

---

## 📂 Project Structure

```
  src/
  api/              # axios instance
  components/       # reusable UI components (Table, Select, Page, Input...)
  pages/            # page modules (Dashboard, Projects, Reservoirs, Well Targets)
    projects/
      ListPage.tsx
      FormPage.tsx
  queries/          # React Query hooks for API endpoints
  router/           # application routes
  types/            # TypeScript interfaces and models
  App.tsx           # main layout (top navigation + outlet)
  main.tsx          # application entry point
```


---

## ▶️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/guivezula/offshore-management.git
cd offshore-management
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
```
### 3. Run the development server

```bash
npm run dev
# or
yarn dev
```
The application will be available at `http://localhost:5173`.

## 🧱 Features
- Dashboard summarizing all entities (projects, reservoirs, well targets)

- CRUD for projects (create, list)

- Reusable generic table component

- API querying with React Query

- Global navigation with route-based tab system

- Clean and scalable folder structure

- Fully typed codebase with TypeScript

## 📌 Notes

- API endpoints are consumed via the backend provided in the challenge.

- The UI is intentionally minimalistic to focus on architecture, maintainability, and clarity.