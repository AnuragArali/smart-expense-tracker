import {
  useState,
  useRef,
  useEffect,
} from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import { askAI } from "../services/api";

import SuggestedQuestions from "../components/ai/SuggestedQuestions";
import TypingIndicator from "../components/ai/TypingIndicator";
import MessageBubble from "../components/ai/MessageBubble";

function AIAssistant() {
  const [question, setQuestion] = useState("");

  const [messages, setMessages] = useState([]);

  const [loading, setLoading] = useState(false);

  const [chatId, setChatId] = useState(Date.now());

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  // ===============================
  // Stream AI Response
  // ===============================

  const streamResponse = async (text) => {
    let current = "";

    setMessages((prev) => [
      ...prev,
      {
        sender: "ai",
        text: "",
      },
    ]);

    const words = text.split(" ");

    for (let i = 0; i < words.length; i++) {
      current += words[i] + " ";

      setMessages((prev) => {
        const updated = [...prev];

        updated[updated.length - 1] = {
          sender: "ai",
          text: current,
        };

        return updated;
      });

      await new Promise((resolve) =>
        setTimeout(resolve, 25)
      );
    }
  };

  // ===============================
  // Send Message
  // ===============================

  const sendMessage = async () => {
    if (!question.trim()) return;

    const currentQuestion = question;

    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text: currentQuestion,
      },
    ]);

    setQuestion("");

    setLoading(true);

    try {
      const res = await askAI(currentQuestion);

      await streamResponse(
        res.data.reply
      );
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text:
            "Sorry, I couldn't process your request.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // ===============================
  // New Chat
  // ===============================

  const newChat = () => {
    setMessages([]);
    setQuestion("");
    setChatId(Date.now());
  };

  // ===============================
  // Clear Chat
  // ===============================

  const clearChat = () => {
    setMessages([]);
  };
    return (
    <div className="flex min-h-screen bg-slate-100">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <div className="max-w-7xl mx-auto p-8">

          {/* Header */}

          <div className="flex justify-between items-center mb-6">

            <div>

              <h1 className="text-4xl font-bold">
                🤖 AI Financial Assistant
              </h1>

              <p className="text-slate-500 mt-2">
                Ask anything about your expenses,
                income, budget and savings.
              </p>

            </div>

            <div className="flex gap-3">

              <button
                onClick={newChat}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-xl transition"
              >
                New Chat
              </button>

              <button
                onClick={clearChat}
                className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-xl transition"
              >
                Clear Chat
              </button>

            </div>

          </div>

          {/* Suggested Questions */}

          <SuggestedQuestions
            onSelect={(q) =>
              setQuestion(q)
            }
          />

          {/* Chat Box */}

          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 h-[700px] flex flex-col">

            {/* Messages */}

            <div className="flex-1 overflow-y-auto p-6 space-y-5">

              {messages.length === 0 && (

                <div className="text-center mt-28">

                  <h2 className="text-3xl font-bold text-slate-700">
                    Welcome 👋
                  </h2>

                  <p className="text-slate-500 mt-4">
                    Ask AI anything about your finances.
                  </p>

                  <div className="mt-10 text-slate-400">

                    <p className="mb-3">
                      Try asking:
                    </p>

                    <div className="space-y-2">

                      <p>
                        • How much did I spend this month?
                      </p>

                      <p>
                        • Which category costs me the most?
                      </p>

                      <p>
                        • Give me saving tips.
                      </p>

                      <p>
                        • Compare income and expenses.
                      </p>

                    </div>

                  </div>

                </div>

              )}

              {messages.map((message, index) => (

                <MessageBubble
                  key={index}
                  message={message}
                />

              ))}

              {loading && (
                <TypingIndicator />
              )}

              <div ref={bottomRef}></div>

            </div>

            {/* Input */}

            <div className="border-t border-slate-200 p-5">

              <div className="flex gap-4">

                <input
                  type="text"
                  value={question}
                  placeholder="Ask AI anything..."
                  onChange={(e) =>
                    setQuestion(e.target.value)
                  }
                  onKeyDown={(e) => {
                    if (
                      e.key === "Enter" &&
                      !loading
                    ) {
                      sendMessage();
                    }
                  }}
                  className="flex-1 border border-slate-300 rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                />

                <button
                  onClick={sendMessage}
                  disabled={loading}
                  className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white px-8 rounded-xl font-semibold transition"
                >
                  {loading
                    ? "Thinking..."
                    : "Send"}
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AIAssistant;
