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

      <div className="wrap py-8 md:py-12">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="glass p-4">
              <div className="skeleton h-3 w-24" />
              <div className="skeleton mt-3 h-6 w-16" />
            </div>
          ))}
        </div>

        <div className="skeleton mt-8 h-5 w-40" />
        <div className="skeleton mt-2 h-7 w-56 max-w-full" />

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="glass overflow-hidden">
              <div className="skeleton h-32 w-full rounded-none md:h-36" />
              <div className="p-4">
                <div className="skeleton h-4 w-28" />
                <div className="skeleton mt-3 h-3 w-36" />
                <div className="skeleton mt-3 h-3 w-full" />
                <div className="skeleton mt-4 h-8 w-32" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
