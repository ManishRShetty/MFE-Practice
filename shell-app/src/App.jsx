import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import React from 'react';
const FlightApp = React.lazy(() => import('flightApp/App'));
const TrainApp = React.lazy(() => import('trainsApp/App'));

function Navigation() {
  return (
    <nav>
      <ul>
        <li style={{ color: "red" }}>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/flights">Flights</Link>
        </li>
        <li>
          <Link to="/hotels">Hotels</Link>
        </li>
        <li>
          <Link to="/trains">Trains</Link>
        </li>
      </ul>
    </nav>
  )
}

function App() {
  return (
    <>
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path="/" element={<h1>Home</h1>} />
          <Route path="/flights" element={<FlightApp />} />
          <Route path="/trains" element={<TrainApp />} />
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
