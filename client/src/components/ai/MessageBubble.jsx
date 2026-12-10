import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Bot, User, Copy } from "lucide-react";
import toast from "react-hot-toast";

function MessageBubble({ message }) {
  const isUser = message.sender === "user";

  const copy = () => {
    navigator.clipboard.writeText(message.text);
    toast.success("Copied");
  };

  return (
    <div className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && (
        <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white shrink-0">
          <Bot size={20} />
        </div>
      )}

      <div
        className={`relative max-w-[75%] rounded-2xl px-5 py-4 shadow ${
          isUser
            ? "bg-indigo-600 text-white"
            : "bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
        }`}
      >
        {!isUser && (
          <button
            type="button"
            onClick={copy}
            aria-label="Copy reply"
            className="absolute top-3 right-3 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            <Copy size={16} />
          </button>
        )}

        {isUser ? (
          <p>{message.text}</p>
        ) : (
          <div className="prose prose-sm dark:prose-invert max-w-none pr-6">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {message.text}
            </ReactMarkdown>
          </div>
        )}
      </div>

      {isUser && (
        <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white shrink-0">
          <User size={20} />
        </div>
      )}
    </div>
  );
}

export default MessageBubble;
