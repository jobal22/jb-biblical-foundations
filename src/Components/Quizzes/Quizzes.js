import React, {useState} from 'react'
import "./Quizzes.css"

function Quizzes({questions}) {
    
  const [userAnswers, setUserAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Update answers
  const handleAnswer = (id, answer) => {
    setUserAnswers({
      ...userAnswers,
      [id]: answer
    });
  };

  // Check if all questions have been answered
  const allAnswered = questions.every((question) => {
    const answer = userAnswers[question.id];

    return answer !== undefined && answer.toString().trim() !== "";
  });

  // Calculate multiple-choice score
  const gradedQuestions = questions.filter(
    (question) => question.type === "multiple-choice"
  );

  const score = gradedQuestions.filter(
    (question) =>
      userAnswers[question.id] === question.correctAnswer
  ).length;

  const handleRestart = () => {
    setUserAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="quiz">

      <h2>Quiz</h2>

      {!submitted ? (

        <>
          {questions.map((question, index) => (

            <div key={question.id} className="question">

              <h3>
                {index + 1}. {question.question}
              </h3>

              {/* MULTIPLE CHOICE */}
              {question.type === "multiple-choice" && (

                <div>
                  {question.answers.map((answer, answerIndex) => (

                    <label key={answerIndex}>
                      <input
                        type="radio"
                        name={`question-${question.id}`}
                        checked={
                          userAnswers[question.id] === answerIndex
                        }
                        onChange={() =>
                          handleAnswer(question.id, answerIndex)
                        }
                      />

                      {String.fromCharCode(65 + answerIndex)}) {answer}
                    </label>

                  ))}
                </div>

              )}

              {/* TEXTAREA */}
              {question.type === "textarea" && (

                <textarea
                  value={userAnswers[question.id] || ""}
                  onChange={(e) =>
                    handleAnswer(question.id, e.target.value)
                  }
                  placeholder={question.placeholder}
                  rows="5"
                  className='quizTextarea'
                />

              )}

            </div>

          ))}

          <button
            onClick={() => setSubmitted(true)}
            disabled={!allAnswered}
          >
            Submit Quiz
          </button>
        </>

      ) : (

        /* RESULTS */

        <div>

          <h2>Quiz Results</h2>

          {questions.map((question, index) => {

            const isMultipleChoice =
              question.type === "multiple-choice";

            const isCorrect =
              userAnswers[question.id] === question.correctAnswer;

            return (

              <div key={question.id}>

                <h3>
                  {index + 1}. {question.question}
                </h3>

                {isMultipleChoice ? (

                  isCorrect ? (

                    <p style={{ color: "green" }}>
                      Correct!
                    </p>

                  ) : (

                    <p style={{ color: "red" }}>
                      Incorrect! Correct answer:{" "}
                      {String.fromCharCode(
                        65 + question.correctAnswer
                      )}) {question.answers[question.correctAnswer]}
                    </p>

                  )

                ) : (

                  <div>
                    <p><strong>Your response:</strong></p>
                    <p>{userAnswers[question.id]}</p>
                    <p>Written response submitted.</p>
                  </div>

                )}

              </div>

            );

          })}

          <h2>
            Your Score: {score} / {gradedQuestions.length}
          </h2>

          <button onClick={handleRestart}>
            Try Again
          </button>

        </div>

      )}

    </div>
  );
}

export default Quizzes