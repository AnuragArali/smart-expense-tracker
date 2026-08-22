import { Sparkles, RefreshCw } from "lucide-react";

function AIInsights({
  insights,
  loading,
  generateInsights,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 h-[430px] overflow-y-auto">

      <div className="flex justify-between items-center mb-6">

        <div className="flex items-center gap-3">

          <Sparkles
            size={28}
            className="text-indigo-600"
          />

          <h2 className="text-2xl font-bold">
            AI Financial Advisor
          </h2>

        </div>

        <button
          onClick={generateInsights}
          disabled={loading}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl flex items-center gap-2 transition disabled:opacity-50"
        >

          <RefreshCw
            size={18}
            className={loading ? "animate-spin" : ""}
          />

          {loading
            ? "Generating..."
            : insights
            ? "Generate Again"
            : "Generate AI Insights"}

        </button>

      </div>

      {!loading && !insights && (

        <div className="text-center py-12 text-slate-500">

          <p className="text-lg">
            Click the button above to generate personalized
            financial insights using AI.
          </p>

        </div>

      )}

      {loading && (

        <div className="space-y-4">

          <div className="h-5 bg-slate-200 rounded animate-pulse"></div>

          <div className="h-5 bg-slate-200 rounded animate-pulse"></div>

          <div className="h-5 bg-slate-200 rounded animate-pulse"></div>

          <div className="h-5 bg-slate-200 rounded animate-pulse"></div>

          <div className="h-5 bg-slate-200 rounded animate-pulse"></div>

        </div>

      )}

      {insights && !loading && (

        <div className="space-y-8">

          {/* Summary */}

          <div className="bg-slate-50 rounded-xl p-5">

            <h3 className="font-semibold text-xl mb-3">
              Summary
            </h3>

            <p className="text-slate-700 leading-7">
              {insights.summary}
            </p>

          </div>

          {/* Strengths */}

          <div className="bg-green-50 rounded-xl p-5">

            <h3 className="font-semibold text-lg text-green-700 mb-3">
              Strengths
            </h3>

            <ul className="list-disc ml-5 space-y-2">

              {insights.strengths.map((item, index) => (

                <li key={index}>
                  {item}
                </li>

              ))}

            </ul>

          </div>

          {/* Warnings */}

          <div className="bg-yellow-50 rounded-xl p-5">

            <h3 className="font-semibold text-lg text-yellow-700 mb-3">
              Warnings
            </h3>

            <ul className="list-disc ml-5 space-y-2">

              {insights.warnings.map((item, index) => (

                <li key={index}>
                  {item}
                </li>

              ))}

            </ul>

          </div>

          {/* Recommendations */}

          <div className="bg-blue-50 rounded-xl p-5">

            <h3 className="font-semibold text-lg text-blue-700 mb-3">
              Recommendations
            </h3>

            <ul className="list-disc ml-5 space-y-2">

              {insights.recommendations.map((item, index) => (

                <li key={index}>
                  {item}
                </li>

              ))}

            </ul>

          </div>

        </div>

      )}

    </div>
  );
}

export default AIInsights;