import { useState, useEffect } from "react";
import Question from "./Question";
import "./App.css";

function App() {
  const data = [
    {
      question: "What is the capital of India?",
      options: ["Delhi", "Mumbai", "Kolkata", "Chennai"],
      answer: "Delhi"
    },
    {
      question: "React is a ____?",
      options: ["Framework", "Library", "Language", "Compiler"],
      answer: "Library"
    },
    {
      question: "Which company developed React?",
      options: ["Google", "Microsoft", "Facebook", "Apple"],
      answer: "Facebook"
    }
  ];

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [end, setEnd] = useState(false);
  const [time, setTime] = useState(30);
  const [selected, setSelected] = useState({});

  useEffect(() => {
    if (time === 0) {
      nextQ();
      return; 
    }
    const t = setTimeout(() => setTime(time - 1), 1000);  //eccc haiii
    return () => clearTimeout(t);
  }, [time]);

  const handleAnswer = (opt) => {
    setSelected({ ...selected, [index]: opt });
  };

  const nextQ = () => {
    if (index + 1 < data.length) {
      setIndex(index + 1);
      setTime(30);
    }
  };

  const prevQ = () => {
    if (index > 0) {
      setIndex(index - 1);
      setTime(30);
    }
  };

  const submitQuiz = () => {
    let s = 0;
    data.forEach((q, i) => {
      if (selected[i] === q.answer) {
        s++;
      }
    });
    setScore(s);
    setEnd(true);
  };

  return (
    <div className="App">
     <h1>TEST</h1>
     <hr></hr>
      {!end ? (
        <div className="quiz-box">
          <Question
            question={data[index].question}
            options={data[index].options}
            onAnswer={handleAnswer}
            timer={time}
          />
          <div>
            <button onClick={prevQ} disabled={index === 0}>
              Previous
            </button>
            {index < data.length - 1 ? (
              <button onClick={nextQ}>Next</button>
            ) : (
              <button onClick={submitQuiz}>Submit</button>
            )}
          </div>
        </div>
      ) : (
        <div className="quiz-box">
          <h2>Quiz Finished</h2>
          <p>Score: {score} / {data.length}</p>
        </div>
      )}
    </div>
  );
}

export default App;