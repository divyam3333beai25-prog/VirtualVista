import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import destinations from "../data/destinations";


const quizQuestions = {
  paris: [
    {
      question: "Which world-famous landmark in Paris was built for the 1889 World's Fair?",
      options: ["Arc de Triomphe", "Eiffel Tower", "Louvre Pyramid", "Notre-Dame"],
      answer: "Eiffel Tower"
    },
    {
      question: "Which museum in Paris is the permanent home of Leonardo da Vinci's Mona Lisa?",
      options: ["Musée d'Orsay", "Centre Pompidou", "Louvre Museum", "Rodin Museum"],
      answer: "Louvre Museum"
    },
    {
      question: "What major river flows directly through the historical heart of Paris?",
      options: ["Thames", "Danube", "Seine", "Rhine"],
      answer: "Seine"
    }
  ],
  tokyo: [
    {
      question: "Tokyo was known by what historical name prior to 1868?",
      options: ["Kyoto", "Edo", "Osaka", "Nara"],
      answer: "Edo"
    },
    {
      question: "Which iconic Tokyo intersection is known as the busiest pedestrian crossing in the world?",
      options: ["Shinjuku Crossing", "Ginza Square", "Shibuya Crossing", "Akihabara Strip"],
      answer: "Shibuya Crossing"
    },
    {
      question: "What is Tokyo's oldest and most famous Buddhist temple?",
      options: ["Meiji Shrine", "Senso-ji Temple", "Kinkaku-ji", "Fushimi Inari"],
      answer: "Senso-ji Temple"
    }
  ],
  "taj-mahal": [
    {
      question: "In which Indian city is the Taj Mahal located?",
      options: ["Delhi", "Agra", "Jaipur", "Varanasi"],
      answer: "Agra"
    },
    {
      question: "Which Mughal Emperor commissioned the creation of the Taj Mahal?",
      options: ["Akbar the Great", "Shah Jahan", "Babur", "Humayun"],
      answer: "Shah Jahan"
    },
    {
      question: "What primary material gives the Taj Mahal its radiant white appearance?",
      options: ["White Sandstone", "Ivory Marble", "Granite", "Limestone"],
      answer: "Ivory Marble"
    }
  ],
  dubai: [
    {
      question: "What is the name of the tallest building in the world located in Dubai?",
      options: ["Burj Al Arab", "Burj Khalifa", "Dubai Frame", "Princess Tower"],
      answer: "Burj Khalifa"
    },
    {
      question: "Which famous man-made archipelago shaped like a palm tree is in Dubai?",
      options: ["Palm Jumeirah", "The World Islands", "Bluewaters Island", "Deira Islands"],
      answer: "Palm Jumeirah"
    }
  ],
  london: [
    {
      question: "What is the nickname of the famous Great Bell of the clock tower in London?",
      options: ["Big Ben", "Tower Bridge", "London Eye", "The Shard"],
      answer: "Big Ben"
    },
    {
      question: "Which official London residence serves as the administrative headquarters of the British monarch?",
      options: ["Kensington Palace", "Windsor Castle", "Buckingham Palace", "Hampton Court"],
      answer: "Buckingham Palace"
    }
  ],
  "new-york": [
    {
      question: "On which island is the Statue of Liberty situated?",
      options: ["Staten Island", "Liberty Island", "Manhattan", "Ellis Island"],
      answer: "Liberty Island"
    },
    {
      question: "Which sprawling urban green space is located in the center of Manhattan?",
      options: ["Prospect Park", "Central Park", "Battery Park", "Bryant Park"],
      answer: "Central Park"
    }
  ],
  rome: [
    {
      question: "Which ancient amphitheatre in Rome hosted gladiator contests?",
      options: ["Pantheon", "Colosseum", "Roman Forum", "Circus Maximus"],
      answer: "Colosseum"
    },
    {
      question: "Tossing a coin into which famous fountain is said to ensure a return to Rome?",
      options: ["Fontana dei Quattro Fiumi", "Trevi Fountain", "Triton Fountain", "Barcaccia"],
      answer: "Trevi Fountain"
    }
  ],
  switzerland: [
    {
      question: "Which iconic mountain peak is one of the highest summits in the Swiss Alps?",
      options: ["Mont Blanc", "Matterhorn", "Mount Everest", "Kilimanjaro"],
      answer: "Matterhorn"
    },
    {
      question: "Which major Swiss city is famous for its jet d'eau fountain and international diplomacy?",
      options: ["Zurich", "Geneva", "Bern", "Lucerne"],
      answer: "Geneva"
    }
  ]
};

function Quiz() {
  const { id } = useParams();
  const destination = destinations.find((item) => item.id === id);

  const questions = quizQuestions[id] || quizQuestions.paris;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [isFinished, setIsFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15); // 15 seconds per question

  const currentQ = questions[currentIndex];

  
  useEffect(() => {
    if (isFinished || selectedOption) return;

    if (timeLeft === 0) {
   
      setSelectedOption("TIMEOUT");
      return;
    }

    const timerId = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [timeLeft, isFinished, selectedOption]);


  const handleSelectOption = (option) => {
    if (selectedOption) return;

    setSelectedOption(option);
    if (option === currentQ.answer) {
      setScore((prev) => prev + 1);
    }
  };


  const handleNextQuestion = () => {
    if (currentIndex === questions.length - 1) {
      setIsFinished(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption("");
      setTimeLeft(15);
    }
  };

 
  const handleRestart = () => {
    setCurrentIndex(0);
    setScore(0);
    setSelectedOption("");
    setIsFinished(false);
    setTimeLeft(15);
  };

  if (!destination) {
    return (
      <div className="quiz-error-layout">
        <Navbar />
        <main className="page-error-container">
          <h2>Quiz Not Found</h2>
          <p>Please select a valid destination to begin the quiz.</p>
          <Link to="/explore" className="primary-button">
            Go to Explore
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  
  if (isFinished) {
    const percentage = Math.round((score / questions.length) * 100);
    const passed = percentage >= 60;

    return (
      <div className="quiz-page-container">
        <Navbar />
        <main className="quiz-main">
          <section className="quiz-result-card" aria-label="Quiz Results">
            <span className="result-trophy">{passed ? "🏆" : "📚"}</span>
            <p className="section-label">QUIZ SUMMARY</p>
            <h1>{passed ? "Excellent Knowledge!" : "Good Effort!"}</h1>
            <p>You completed the {destination.name} Cultural Quiz.</p>

            <div className="score-circle">
              <span className="score-num">
                {score} / {questions.length}
              </span>
              <span className="score-pct">{percentage}% Correct</span>
            </div>

            <div className="result-buttons">
              <button
                type="button"
                className="secondary-button"
                onClick={handleRestart}
              >
                ↺ Retry Quiz
              </button>
              <Link
                to={`/destination/${destination.id}`}
                className="primary-button"
              >
                Back to {destination.name} →
              </Link>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="quiz-page-container">
      <Navbar />

      <main className="quiz-main">
        <section className="quiz-box" aria-label="Active Quiz Question">
          {/* Header Bar */}
          <div className="quiz-top-bar">
            <div>
              <span className="quiz-landmark-badge">
                📍 {destination.name.toUpperCase()}
              </span>
              <span className="quiz-progress-text">
                Question {currentIndex + 1} of {questions.length}
              </span>
            </div>

            {/* Countdown Timer Badge */}
            <div className={`quiz-timer-badge ${timeLeft <= 5 ? "urgent" : ""}`}>
              ⏱️ {timeLeft}s
            </div>
          </div>

          {/* Progress bar */}
          <div className="quiz-progress-bar-bg">
            <div
              className="quiz-progress-bar-fill"
              style={{
                width: `${((currentIndex + 1) / questions.length) * 100}%`
              }}
            />
          </div>

          <h2 className="quiz-question-title">{currentQ.question}</h2>

          {/* Options Grid */}
          <div className="quiz-options-grid">
            {currentQ.options.map((option) => {
              let optionClass = "quiz-choice-btn";

              if (selectedOption) {
                if (option === currentQ.answer) {
                  optionClass += " correct-ans";
                } else if (selectedOption === option) {
                  optionClass += " incorrect-ans";
                } else {
                  optionClass += " disabled";
                }
              }

              return (
                <button
                  key={option}
                  type="button"
                  className={optionClass}
                  onClick={() => handleSelectOption(option)}
                  disabled={!!selectedOption}
                >
                  <span className="choice-indicator">✦</span>
                  <span className="choice-text">{option}</span>
                </button>
              );
            })}
          </div>

          {/* Feedback & Next Button */}
          {selectedOption && (
            <div className="quiz-feedback-box">
              <p className="feedback-message">
                {selectedOption === currentQ.answer
                  ? "✅ Correct! Well done."
                  : selectedOption === "TIMEOUT"
                  ? `⏰ Time is up! The correct answer was: ${currentQ.answer}`
                  : `❌ Incorrect! The correct answer is: ${currentQ.answer}`}
              </p>

              <button
                type="button"
                className="primary-button"
                onClick={handleNextQuestion}
              >
                {currentIndex === questions.length - 1
                  ? "Finish & View Results 🏆"
                  : "Next Question →"}
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Quiz;