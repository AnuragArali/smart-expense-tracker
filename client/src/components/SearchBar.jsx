import { Search, RotateCcw } from "lucide-react";

function SearchBar({
  filters,
  setFilters,
  categories,
}) {
  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const resetFilters = () => {
    setFilters({
      search: "",
      category: "All",
      dateRange: "all",
      sort: "latest",
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-5">

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">

        {/* Search */}

        <div className="relative">

          <Search
            size={18}
            className="absolute left-4 top-3.5 text-gray-400"
          />

          <input
            type="text"
            name="search"
            value={filters.search}
            onChange={handleChange}
            placeholder="Search expenses..."
            className="w-full border rounded-xl pl-11 pr-4 py-3"
          />

        </div>

        {/* Category */}

        <select
          name="category"
          value={filters.category}
          onChange={handleChange}
          className="border rounded-xl px-4 py-3"
        >
          <option value="All">All Categories</option>

          {categories.map((category) => (
            <option
              key={category}
              value={category}
            >
              {category}
            </option>
          ))}
        </select>

        {/* Date */}

        <select
          name="dateRange"
          value={filters.dateRange}
          onChange={handleChange}
          className="border rounded-xl px-4 py-3"
        >
          <option value="all">All Time</option>

          <option value="today">Today</option>

          <option value="week">Last 7 Days</option>

          <option value="month">This Month</option>

          <option value="lastMonth">Last Month</option>
        </select>

        {/* Sort */}

        <select
          name="sort"
          value={filters.sort}
          onChange={handleChange}
          className="border rounded-xl px-4 py-3"
        >
          <option value="latest">Latest</option>

          <option value="oldest">Oldest</option>

          <option value="high">Highest Amount</option>

          <option value="low">Lowest Amount</option>
        </select>

        {/* Reset */}

        <button
          onClick={resetFilters}
          className="flex items-center justify-center gap-2 bg-slate-800 text-white rounded-xl hover:bg-slate-900 transition"
        >
          <RotateCcw size={18} />

          Reset
        </button>

      </div>

    </div>
  );
}

export default SearchBar;