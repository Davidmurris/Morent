
# MORENT
## About the Project
This is a car rental website.

# MORENT - Car Rental Website

MORENT is a responsive car rental website built with React and Tailwind CSS.

The platform allows users to explore available cars, search for vehicles, view car details, and proceed to a rental summary.

This project was built as a practical learning project to improve my skills in React, JavaScript, API integration, and responsive web development.

## Technologies Used

- React – Building reusable user interface components.
- JavaScript – Application logic and interactivity.
- Tailwind CSS – Styling and responsive layouts.
- React Router – Navigation between pages.
- JSON Server – Providing car data through a local API.
- Vite – Development environment and build tool.

  ## Features

- Responsive car rental interface.
- Browse popular and recommended cars.
- Search cars by name.
- View all popular cars.
- Show more recommended cars.
- Navigate to a rental summary page.
- Pickup and drop-off location selection.
- Pickup and drop-off date and time selection.
- Swap pickup and drop-off locations.
- Fetch car data from an API.
- Loading and error handling.

## Getting Started
## Getting Started

Follow these steps to set up and run the MORENT project on your local machine.

### 1. Clone the repository

Download a copy of the project from GitHub.

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate into the project folder

Move into the project directory.

```bash
cd my-rental-app
```

### 3. Install dependencies

Install all the required packages and libraries used by the project.

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory of the project and add the following API URL.

```env
VITE_API_URL=http://localhost:3000
```

This tells the application where to find the local API that provides the car data.

### 5. Start the JSON Server

Run JSON Server to make the car data available through a local API.

```bash
npx json-server --watch ../db.json --port 3000
```

The API will be available at:

`http://localhost:3000/cars`

Keep this terminal running while using the application.

### 6. Start the React development server

Open another terminal in the project folder and run:

```bash
npm run dev
```

This starts the MORENT application locally.

Open the local URL displayed in your terminal (usually `http://localhost:5173/`) in your browser.

## Project Structure

```text
my-rental-app/
│
├── public/
│   └── images/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── FeaturedCars.jsx
│   │   ├── PopularCars.jsx
│   │   ├── Recommended.jsx
│   │   ├── RentalOptions.jsx
│   │   └── Footer.jsx
│   │
│   ├── pages/
│   │   ├── RentalSummary.jsx
│   │   └── AllPopularCars.jsx
│   │
│   ├── hooks/
│   │   └── useFetch.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .env
├── package.json
└── README.md
```

**Note:** This is an example structure. Adjust the folders and filenames to match your actual project.

## Author

Built by David Ogbonna as a practical project while learning React and modern frontend development.



