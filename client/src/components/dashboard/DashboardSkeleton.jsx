function DashboardSkeleton() {
  return (
    <div className="animate-pulse space-y-6">

      {/* Finance Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="h-36 bg-slate-200 rounded-2xl"
          />
        ))}
      </div>

      {/* Quick Actions */}
      <div className="h-24 bg-slate-200 rounded-2xl" />

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-[430px] bg-slate-200 rounded-2xl" />
        <div className="h-[430px] bg-slate-200 rounded-2xl" />
      </div>

      {/* Bottom */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-[430px] bg-slate-200 rounded-2xl" />
        <div className="h-[430px] bg-slate-200 rounded-2xl" />
      </div>

    </div>
  );
}

export default DashboardSkeleton;