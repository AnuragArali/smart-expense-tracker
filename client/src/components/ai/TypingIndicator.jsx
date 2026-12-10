function TypingIndicator() {
  return (
    <div className="flex justify-start">

      <div className="bg-slate-200 rounded-2xl px-5 py-3">

        <div className="flex gap-2">

          <div className="w-2 h-2 rounded-full bg-gray-500 animate-bounce"></div>

          <div
            className="w-2 h-2 rounded-full bg-gray-500 animate-bounce"
            style={{
              animationDelay: ".15s",
            }}
          ></div>

          <div
            className="w-2 h-2 rounded-full bg-gray-500 animate-bounce"
            style={{
              animationDelay: ".3s",
            }}
          ></div>

        </div>

      </div>

    </div>
  );
}

export default TypingIndicator;