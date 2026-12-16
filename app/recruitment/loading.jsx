export default function RecruitmentLoading() {
  return (
    <div className="wrap py-12 md:py-16">
      <div className="skeleton h-6 w-32" />
      <div className="skeleton mt-4 h-9 w-72 max-w-full" />
      <div className="skeleton mt-3 h-4 w-full max-w-xl" />
      <div className="skeleton mt-5 h-12 w-full rounded-2xl" />

      <div className="glass-soft mt-8 flex flex-col gap-3 rounded-2xl p-3 md:flex-row md:items-center">
        <div className="skeleton h-10 flex-1 rounded-xl" />
        <div className="skeleton h-10 w-44 rounded-xl" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="glass-soft overflow-hidden rounded-2xl">
            <div className="skeleton h-40 w-full rounded-none" />
            <div className="p-4">
              <div className="skeleton h-5 w-4/5" />
              <div className="skeleton mt-3 h-3 w-full" />
              <div className="skeleton mt-2 h-3 w-2/3" />
              <div className="skeleton mt-4 h-1.5 w-full rounded-full" />
              <div className="mt-4 flex gap-2">
                <div className="skeleton h-9 flex-1 rounded-xl" />
                <div className="skeleton h-9 flex-1 rounded-xl" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}