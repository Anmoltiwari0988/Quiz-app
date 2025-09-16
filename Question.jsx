import './Question.css'

function Question({ question, options, onAnswer, timer }) {

  return (

    <div>

      <h2>{question}</h2>

      <p>Time left: {timer} sec</p>

      {options.map((opt, i) => (

        <button key={i} onClick={() => onAnswer(opt)}>

          {opt}

        </button>

      ))}

    </div>

  );

}



export default Question;