
# Goal Manager App

A simple and modern **Goal Manager Web Application** that allows users to create, manage, and track their personal goals efficiently.

This application provides an easy-to-use interface where users can add goals, update them, mark them as completed, and delete them when finished.

---

## Features

* Create new goals
* Update existing goals
* Mark goals as completed
* Delete goals
* View all goals in a clean dashboard
* Responsive user interface
* Modern card-based layout

---

## Tech Stack

**Frontend**

* React / Next.js
* Tailwind CSS

**Backend**

* Node.js
* Express / Next.js API Routes

**Database**

* MongoDB

**Deployment**

* Vercel

---

## Project Structure

```
goal-manager-app
│
├── components
│   ├── GoalCard.jsx
│   ├── GoalForm.jsx
│   ├── GoalList.jsx
│   └── Navbar.jsx
│
├── pages
│   ├── index.jsx
│   └── api
│       └── goals.js
│
├── models
│   └── Goal.js
│
├── lib
│   └── mongodb.js
│
├── styles
│   └── globals.css
│
├── package.json
└── README.md
```

---

## Installation

1. Clone the repository

```
git clone https://github.com/your-username/goal-manager-app.git
```

2. Navigate to the project directory

```
cd goal-manager-app
```

3. Install dependencies

```
npm install
```

4. Create a `.env.local` file and add your MongoDB connection string

```
MONGODB_URI=your_mongodb_connection_string
```

5. Run the development server

```
npm run dev
```

The application will run on:

```
http://localhost:3000
```

---

## API Endpoints

| Method | Endpoint                | Description       |
| ------ | ----------------------- | ----------------- |
| POST   | /api/goals              | Create a new goal |
| GET    | /api/goals              | Get all goals     |
| PUT    | /api/goals/:id          | Update goal       |
| PATCH  | /api/goals/:id/complete | Mark goal as done |
| DELETE | /api/goals/:id          | Delete goal       |

---

## User Interface

The application dashboard includes:

* Goal creation form
* List of goals displayed as cards
* Buttons for editing, deleting, and completing goals
* Statistics for total, completed, and pending goals

---

## Future Improvements

* User authentication
* Goal categories
* Progress tracking
* Dark mode support
* Notifications

---

## Author

**Siddharth Malik**
B.Tech Student – Bennett University
