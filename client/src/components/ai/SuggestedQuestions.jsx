const questions = [
  "How much did I spend this month?",
  "What is my biggest expense?",
  "How much did I spend on Food?",
  "Give me saving tips",
  "Did I exceed my budget?",
  "Compare income and expenses",
];

function SuggestedQuestions({ onSelect }) {
  return (
    <div className="flex flex-wrap gap-3 mb-5">
      {questions.map((q) => (
        <button
          key={q}
          onClick={() => onSelect(q)}
          className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm transition"
        >
          {q}
        </button>
      ))}
    </div>
  );
}

export default SuggestedQuestions;