export default function Loading() {
  return (
    <div>
      <div className="border-b border-white/5 pb-10 pt-10 md:pb-14 md:pt-14">
        <div className="wrap">
          <div className="skeleton h-6 w-36" />
          <div className="skeleton mt-4 h-8 w-72 max-w-full md:h-10" />
          <div className="skeleton mt-4 h-4 w-full max-w-xl" />
          <div className="skeleton mt-6 h-11 w-full" />
        </div>
      </div>

      <div className="wrap py-8 pb-16 md:py-12">
        <div className="glass flex flex-col gap-3 p-3 md:flex-row md:items-center md:p-4">
          <div className="skeleton h-11 flex-1" />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-2">
            <div className="skeleton h-11" />
            <div className="skeleton h-11" />
          </div>
        </div>

        <div className="mt-3 flex gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="skeleton h-9 w-24 rounded-full" />
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="glass p-4">
              <div className="flex items-center gap-3">
                <div className="skeleton h-11 w-11 rounded-2xl" />
                <div className="flex-1">
                  <div className="skeleton h-3.5 w-28" />
                  <div className="skeleton mt-2 h-3 w-16" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 flex flex-col gap-2">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="glass-soft flex items-center gap-3 p-3">
              <div className="skeleton h-3 w-6" />
              <div className="skeleton h-11 w-11 rounded-xl" />
              <div className="flex-1">
                <div className="skeleton h-3.5 w-40 max-w-full" />
                <div className="skeleton mt-2 h-3 w-56 max-w-full" />
              </div>
              <div className="skeleton h-8 w-20 rounded-xl" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
