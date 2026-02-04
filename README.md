# Admin Dashboard (React + Vite + Node/Express)

A sales analytics admin dashboard with charts, filters, and summary cards.  
Frontend (React + Vite + Tailwind) consumes the backend API (Node/Express).

## Features
- Sales overview cards
- City/product/category/segment analytics
- Filters by state and date range
- Dark/light theme toggle

## Tech Stack
- Frontend: React, Vite, Tailwind CSS, Recharts, Axios
- Backend: Node.js, Express

## Project Structure
```
/
  backend/        # Node/Express API
  src/            # React app source
  public/
  package.json    # Frontend dependencies
```

## Getting Started

### 1) Install dependencies
```bash
# frontend
npm install

# backend
cd backend
npm install
```

### 2) Run the apps
```bash
# backend (from /backend)
npm run dev

# frontend (from project root)
npm run dev
```

Frontend: http://localhost:5173  
Backend: http://localhost:5000

## API
Base URL: `http://localhost:5000/api`

### GET /sales
Query params:
- `state` (string)
- `from` (YYYY-MM-DD)
- `to` (YYYY-MM-DD)

Response:
```
{
  "selectedState": "California",
  "availableStates": ["Alabama", "California", "..."],
  "cards": { "totalSales": 0, "totalProfit": 0, "quantitySold": 0, "discountPercentage": 0 },
  "charts": {
    "salesByCity": [],
    "salesByProduct": [],
    "salesByCategory": [],
    "salesBySubCategory": [],
    "salesBySegment": []
  }
}
```

## Environment
If you add env vars, document them here.

