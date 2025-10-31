import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import CategorySelectionPage from "./CategorySelectionPage";
import FlashcardQuizPage from "./FlashcardQuizPage";
import "./App.css";

function App() {
  return (
      <Router>
        <div className="main-app-container">
          <header>
            <h1 className="main-app-title">
            Flashcard Quiz</h1>
            <p className="app-description">
            Test your knowledge</p>
          </header>
          
          <main>
            <Routes>
              <Route path="/" element={<CategorySelectionPage />} />
              <Route path="/quiz/:categoryId" element={<FlashcardQuizPage />} />
              // Ensure all pages stay consistent
              <Route path="*" element={
                <div className="main-app-container">
                  <h2 className="section-heading">Page Not Found</h2>
                </div>
              } />
            </Routes>
          </main>
        </div>
      </Router>
  );
}

export default App;