import React from "react"
import { HashRouter as Router, Routes, Route } from "react-router-dom"
import MainPage from "./components/AppLayout"
import SquareContent from "./components/SquareContent/SquareContent"
import Registration from "./components/Registration/Registration"

function App(): JSX.Element {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainPage />}/>
        <Route path="/registration" element={<Registration />}/>
        <Route path="/pages/:squareId" element={<SquareContent />}/>
      </Routes>
    </Router>
  )
}

export default App
