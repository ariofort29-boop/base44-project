export default function DashboardLoading() {
  return (
    <div className="grid gap-6">
      {/* Header skeleton */}
      <div className="flex items-center gap-4">
        <div className="skeleton h-11 w-11 rounded-xl" />
        <div className="grid gap-2">
          <div className="skeleton h-4 w-40" />
          <div className="skeleton h-3 w-24" />
        </div>
      </div>

      {/* Stats skeleton */}
      <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="glass p-4">
            <div className="skeleton h-3 w-20" />
            <div className="skeleton mt-3 h-6 w-14" />
            <div className="skeleton mt-2 h-2 w-24" />
          </div>
        ))}
      </div>

      {/* Lists skeleton */}
      <div className="grid gap-6 lg:grid-cols-2">
        {[0, 1].map((col) => (
          <div key={col} className="glass p-4">
            <div className="skeleton h-3.5 w-28" />
            <div className="mt-4 grid gap-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex items-center justify-between gap-3">
                  <div className="grid flex-1 gap-2">
                    <div className="skeleton h-3.5 w-3/4" />
                    <div className="skeleton h-2.5 w-1/2" />
                  </div>
                  <div className="skeleton h-6 w-20 rounded-full" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}