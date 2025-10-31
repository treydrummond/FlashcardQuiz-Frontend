import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function QuizPage() {
  const { categoryId } = useParams();
  const navigate = useNavigate();

  const [flashcardList, setFlashcardList] = useState([]);
  const [userAnswerInput, setUserAnswerInput] = useState("");
  const [answeredFlashcards, setAnsweredFlashcards] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  // Load new flashcards
  useEffect(() => {
    if (!categoryId) return;

    const loadFlashcardsForCategory = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get(`/api/categories/${categoryId}/flashcards`);
        const flashcardData = Array.isArray(response.data) ? response.data : [];
        setFlashcardList(flashcardData);
        setIsLoading(false);
      } catch (err) {
        console.error("Error fetching flashcards:", err);
        setErrorMessage(err.message || "Failed to load flashcards");
        setIsLoading(false);
      }
    };

    loadFlashcardsForCategory();
  }, [categoryId]);

  const submitUserAnswer = () => {
    if (userAnswerInput.trim() === "") return;

    // Find the first unanswered question
    const nextUnansweredIndex = flashcardList.findIndex((_, index) => !answeredFlashcards[index]);
    if (nextUnansweredIndex === -1) return;

    const currentFlashcard = flashcardList[nextUnansweredIndex];
    const isAnswerCorrect = userAnswerInput.toLowerCase().trim() === currentFlashcard.answer.toLowerCase().trim();

    setAnsweredFlashcards(prev => ({
      ...prev,
      [nextUnansweredIndex]: {
        userAnswer: userAnswerInput,
        isCorrect: isAnswerCorrect,
        correctAnswer: currentFlashcard.answer
      }
    }));

    setUserAnswerInput("");
  };

  // Use Enter to answer
  const handleEnterKeyPress = (e) => {
    if (e.key === 'Enter') {
      submitUserAnswer();
    }
  };

  // Return to the category selection page
  const navigateBackToCategorySelection = () => {
    navigate("/");
  };

  // Uh oh no flashcards
  if (flashcardList.length === 0) {
    return (
      <div className="main-app-container">
        <h2 className="empty-state-message">Uh oh no flashcards</h2>
        <button 
          className="primary-action-button"
          onClick={navigateBackToCategorySelection}
        >
          Back to Categories
        </button>
      </div>
    );
  }

  return (
    <div className="main-app-container">
      <div className="navigation-button-wrapper">
        <button 
          className="back-to-categories-button"
          onClick={navigateBackToCategorySelection}
        >
          ← Back to Categories
        </button>
      </div>

      <div className="flashcard-list-container">
        {flashcardList.map((flashcard, index) => (
          <div key={flashcard.id} className="individual-flashcard">
            <div className="question-text">
              <strong>Question {index + 1}:</strong> {flashcard.question}
            </div>
            <div className="difficulty-indicator">
              <strong>Difficulty:</strong> {flashcard.difficulty}
            </div>
            
            {answeredFlashcards[index] && (
              <div className="answer-feedback-container">
                <div className="user-answer-text">
                  <strong>Your Answer:</strong> {answeredFlashcards[index].userAnswer}
                </div>
                <div className={answeredFlashcards[index].isCorrect ? "correct-answer-feedback" : "incorrect-answer-feedback"}>
                  {answeredFlashcards[index].isCorrect ? "Correct:" : "Incorrect:"} {answeredFlashcards[index].correctAnswer}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="answer-input-wrapper">
        <input
          type="text"
          value={userAnswerInput}
          onChange={(e) => setUserAnswerInput(e.target.value)}
          onKeyPress={handleEnterKeyPress}
          placeholder="Type your answer here..."
          className="answer-text-input"
        />
        <button 
          onClick={submitUserAnswer}
          disabled={userAnswerInput.trim() === ""}
          className="submit-answer-button"
        >
          Submit
        </button>
      </div>
    </div>
  );
}

export default QuizPage;