import { Search, X } from "lucide-react";

function ExpenseFilters({
  filters,
  setFilters,
  categories,
}) {
  const updateFilter = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const clearFilters = () => {
    setFilters({
      search: "",
      category: "All",
      min: "",
      max: "",
      startDate: "",
      endDate: "",
      sort: "",
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 space-y-5">

      <div className="flex items-center gap-2">

        <Search
          size={22}
          className="text-indigo-600"
        />

        <h2 className="text-xl font-bold">
          Search & Filters
        </h2>

      </div>

      {/* Search */}

      <input
        type="text"
        placeholder="Search expense..."
        value={filters.search}
        onChange={(e) =>
          updateFilter(
            "search",
            e.target.value
          )
        }
        className="w-full border rounded-xl px-4 py-3"
      />

      {/* Category */}

      <select
        value={filters.category}
        onChange={(e) =>
          updateFilter(
            "category",
            e.target.value
          )
        }
        className="w-full border rounded-xl px-4 py-3"
      >
        <option value="All">
          All Categories
        </option>

        {categories.map((cat) => (
          <option
            key={cat}
            value={cat}
          >
            {cat}
          </option>
        ))}

      </select>

      {/* Amount */}

      <div className="grid grid-cols-2 gap-4">

        <input
          type="number"
          placeholder="Min Amount"
          value={filters.min}
          onChange={(e) =>
            updateFilter(
              "min",
              e.target.value
            )
          }
          className="border rounded-xl px-4 py-3"
        />

        <input
          type="number"
          placeholder="Max Amount"
          value={filters.max}
          onChange={(e) =>
            updateFilter(
              "max",
              e.target.value
            )
          }
          className="border rounded-xl px-4 py-3"
        />

      </div>

      {/* Date */}

      <div className="grid grid-cols-2 gap-4">

        <input
          type="date"
          value={filters.startDate}
          onChange={(e) =>
            updateFilter(
              "startDate",
              e.target.value
            )
          }
          className="border rounded-xl px-4 py-3"
        />

        <input
          type="date"
          value={filters.endDate}
          onChange={(e) =>
            updateFilter(
              "endDate",
              e.target.value
            )
          }
          className="border rounded-xl px-4 py-3"
        />

      </div>

      {/* Sort */}

      <select
        value={filters.sort}
        onChange={(e) =>
          updateFilter(
            "sort",
            e.target.value
          )
        }
        className="w-full border rounded-xl px-4 py-3"
      >

        <option value="">
          Newest First
        </option>

        <option value="dateAsc">
          Oldest First
        </option>

        <option value="amountDesc">
          Highest Amount
        </option>

        <option value="amountAsc">
          Lowest Amount
        </option>

      </select>

      {/* Clear */}

      <button
        onClick={clearFilters}
        className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl flex justify-center items-center gap-2"
      >

        <X size={18} />

        Clear Filters

      </button>

    </div>
  );
}

export default ExpenseFilters;