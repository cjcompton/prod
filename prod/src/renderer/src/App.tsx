import React from "react"
import { HashRouter as Router, Routes, Route } from "react-router-dom"
import MainPage from "./components/AppLayout"
import SquareNote from "./components/Square/SquareNote"

function App(): JSX.Element {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainPage />}/>
        <Route path="/pages/:squareId" element={<SquareNote />}/>
      </Routes>
    </Router>
  )
}

export default App
