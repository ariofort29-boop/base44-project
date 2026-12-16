export default function DepartmentsLoading() {
  return (
    <div className="wrap py-12 md:py-16">
      <div className="skeleton h-6 w-32" />
      <div className="skeleton mt-4 h-9 w-64 max-w-full" />
      <div className="skeleton mt-3 h-4 w-full max-w-xl" />
      <div className="skeleton mt-2 h-4 w-72 max-w-full" />

      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="glass-soft p-5">
            <div className="flex items-start justify-between">
              <div className="skeleton h-12 w-12 rounded-2xl" />
              <div className="skeleton h-6 w-20 rounded-full" />
            </div>
            <div className="skeleton mt-4 h-5 w-36" />
            <div className="skeleton mt-2 h-3 w-24" />
            <div className="skeleton mt-3 h-3 w-full" />
            <div className="skeleton mt-2 h-3 w-2/3" />
            <div className="skeleton mt-5 h-9 w-full rounded-xl" />
          </div>
        ))}
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="glass-soft p-5">
            <div className="skeleton h-11 w-11 rounded-2xl" />
            <div className="skeleton mt-4 h-4 w-40" />
            <div className="skeleton mt-3 h-3 w-full" />
            <div className="skeleton mt-2 h-3 w-5/6" />
          </div>
        ))}
      </div>
    </div>
  );
}