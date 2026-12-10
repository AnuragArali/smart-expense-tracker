import { Sparkles, RefreshCw } from "lucide-react";

function AIInsights({ insights, loading, generateInsights }) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-lg p-6 h-[430px] overflow-y-auto">
      <div className="flex justify-between items-center mb-6 gap-3">
        <div className="flex items-center gap-3">
          <Sparkles size={28} className="text-indigo-600 dark:text-indigo-400" />

          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
            AI Financial Advisor
          </h2>
        </div>

        <button
          type="button"
          onClick={generateInsights}
          disabled={loading}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl flex items-center gap-2 transition disabled:opacity-50 shrink-0"
        >
          <RefreshCw size={18} className={loading ? "animate-spin" : ""} />

          {loading
            ? "Generating..."
            : insights
            ? "Generate Again"
            : "Generate AI Insights"}
        </button>
      </div>

      {!loading && !insights && (
        <div className="text-center py-12 text-slate-500 dark:text-slate-400">
          <p className="text-lg">
            Click the button above to generate personalized financial insights
            using AI.
          </p>
        </div>
      )}

      {loading && (
        <div className="space-y-4">
          <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded animate-pulse" />
          <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded animate-pulse" />
          <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded animate-pulse" />
          <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded animate-pulse" />
          <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded animate-pulse" />
        </div>
      )}

      {insights && !loading && (
        <div className="space-y-6">
          <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-5">
            <h3 className="font-semibold text-xl mb-3 text-slate-800 dark:text-white">
              Summary
            </h3>

            <p className="text-slate-700 dark:text-slate-300 leading-7">
              {insights.summary}
            </p>
          </div>

          <div className="bg-green-50 dark:bg-green-950/40 rounded-xl p-5">
            <h3 className="font-semibold text-lg text-green-700 dark:text-green-400 mb-3">
              Strengths
            </h3>

            <ul className="list-disc ml-5 space-y-2 text-slate-700 dark:text-slate-300">
              {(insights.strengths || []).map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="bg-yellow-50 dark:bg-yellow-950/40 rounded-xl p-5">
            <h3 className="font-semibold text-lg text-yellow-700 dark:text-yellow-400 mb-3">
              Warnings
            </h3>

            <ul className="list-disc ml-5 space-y-2 text-slate-700 dark:text-slate-300">
              {(insights.warnings || []).map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="bg-blue-50 dark:bg-blue-950/40 rounded-xl p-5">
            <h3 className="font-semibold text-lg text-blue-700 dark:text-blue-400 mb-3">
              Recommendations
            </h3>

            <ul className="list-disc ml-5 space-y-2 text-slate-700 dark:text-slate-300">
              {(insights.recommendations || []).map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default AIInsights;
