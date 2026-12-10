import {
  PlusCircle,
  Sparkles,
  Download,
  FileSpreadsheet,
  Mail,
} from "lucide-react";

function QuickActions({
  onAddExpense,
  onGenerateAI,
  onDownloadReport,
  onDownloadExcel,
  onEmailReport,
  aiReady,
  sendingEmail,
}) {
  return (
    <section
      className="
        bg-white
        dark:bg-slate-900
        border
        border-slate-200
        dark:border-slate-800
        rounded-2xl
        p-6
        shadow-lg
        transition-all
        duration-300
      "
    >
      {/* ================================
          HEADER
      ================================= */}

      <div className="mb-6">
        <h2
          className="
            text-2xl
            font-bold
            text-slate-800
            dark:text-white
          "
        >
          Quick Actions
        </h2>

        <p
          className="
            text-slate-500
            dark:text-slate-400
            mt-1
          "
        >
          Perform common actions quickly
        </p>
      </div>

      {/* ================================
          ACTION BUTTONS
      ================================= */}

      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          xl:grid-cols-5
          gap-4
        "
      >

        {/* =================================
            ADD EXPENSE
        ================================= */}

        <button
          type="button"
          onClick={onAddExpense}
          className="
            group
            flex
            items-center
            justify-center
            gap-2

            bg-indigo-600
            hover:bg-indigo-700

            text-white

            py-4
            px-3

            rounded-xl

            shadow-lg
            shadow-indigo-500/20

            transition-all
            duration-300

            hover:-translate-y-1
            hover:shadow-xl

            active:scale-95
          "
        >
          <PlusCircle
            size={20}
            className="
              transition-transform
              duration-300
              group-hover:scale-110
            "
          />

          <span className="font-semibold">
            Add Expense
          </span>
        </button>

        {/* =================================
            GENERATE AI
        ================================= */}

        <button
          type="button"
          onClick={onGenerateAI}
          className="
            group
            flex
            items-center
            justify-center
            gap-2

            bg-purple-600
            hover:bg-purple-700

            text-white

            py-4
            px-3

            rounded-xl

            shadow-lg
            shadow-purple-500/20

            transition-all
            duration-300

            hover:-translate-y-1
            hover:shadow-xl

            active:scale-95
          "
        >
          <Sparkles
            size={20}
            className="
              transition-transform
              duration-300
              group-hover:scale-110
            "
          />

          <span className="font-semibold">
            Generate AI
          </span>
        </button>

        {/* =================================
            DOWNLOAD PDF
        ================================= */}

        <button
          type="button"
          onClick={onDownloadReport}
          disabled={!aiReady}
          className="
            group
            flex
            items-center
            justify-center
            gap-2

            bg-red-600
            hover:bg-red-700

            disabled:bg-slate-500
            disabled:cursor-not-allowed

            text-white

            py-4
            px-3

            rounded-xl

            shadow-lg

            transition-all
            duration-300

            hover:-translate-y-1
            hover:shadow-xl

            active:scale-95

            disabled:hover:translate-y-0
            disabled:hover:shadow-lg
          "
        >
          <Download
            size={20}
            className="
              transition-transform
              duration-300
              group-hover:scale-110
            "
          />

          <span className="font-semibold">
            Download PDF
          </span>
        </button>

        {/* =================================
            EXPORT EXCEL
        ================================= */}

        <button
          type="button"
          onClick={onDownloadExcel}
          className="
            group
            flex
            items-center
            justify-center
            gap-2

            bg-green-600
            hover:bg-green-700

            text-white

            py-4
            px-3

            rounded-xl

            shadow-lg
            shadow-green-500/20

            transition-all
            duration-300

            hover:-translate-y-1
            hover:shadow-xl

            active:scale-95
          "
        >
          <FileSpreadsheet
            size={20}
            className="
              transition-transform
              duration-300
              group-hover:scale-110
            "
          />

          <span className="font-semibold">
            Export Excel
          </span>
        </button>

        {/* =================================
            EMAIL REPORT
        ================================= */}

        <button
          type="button"
          onClick={onEmailReport}
          disabled={sendingEmail}
          className="
            group
            flex
            items-center
            justify-center
            gap-2

            bg-blue-600
            hover:bg-blue-700

            disabled:bg-blue-400
            disabled:cursor-not-allowed

            text-white

            py-4
            px-3

            rounded-xl

            shadow-lg
            shadow-blue-500/20

            transition-all
            duration-300

            hover:-translate-y-1
            hover:shadow-xl

            active:scale-95

            disabled:hover:translate-y-0
          "
        >
          <Mail
            size={20}
            className={
              sendingEmail
                ? "animate-spin"
                : `
                  transition-transform
                  duration-300
                  group-hover:scale-110
                `
            }
          />

          <span className="font-semibold">
            {sendingEmail
              ? "Sending..."
              : "Email Report"}
          </span>
        </button>

      </div>

      {/* ================================
          PDF INFORMATION
      ================================= */}

      {!aiReady && (
        <p
          className="
            text-xs
            text-slate-400
            dark:text-slate-500
            mt-4
          "
        >
          Generate AI insights before downloading
          the PDF report.
        </p>
      )}

      {/* ================================
          EMAIL INFORMATION
      ================================= */}

      {sendingEmail && (
        <div
          className="
            mt-4
            flex
            items-center
            gap-2
            text-sm
            text-blue-600
            dark:text-blue-400
          "
        >
          <span
            className="
              w-2
              h-2
              bg-blue-500
              rounded-full
              animate-pulse
            "
          />

          Sending your financial report...
        </div>
      )}

    </section>
  );
}

export default QuickActions;