export default function Loading() {
  return (
    <div>
      <div className="border-b border-white/5 pb-10 pt-10 md:pb-14 md:pt-14">
        <div className="wrap">
          <div className="skeleton h-6 w-36" />
          <div className="skeleton mt-4 h-8 w-64 max-w-full md:h-10" />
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

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="flex gap-2">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="skeleton h-9 w-24 rounded-full" />
              ))}
            </div>
            <div className="skeleton mt-3 aspect-[4/3] w-full rounded-3xl md:aspect-[16/9]" />
          </div>
          <div className="flex flex-col gap-4">
            <div className="glass p-4">
              <div className="skeleton h-3 w-24" />
              <div className="skeleton mt-3 h-5 w-32" />
              <div className="skeleton mt-3 h-3 w-full" />
              <div className="skeleton mt-5 h-9 w-full" />
            </div>
            <div className="glass-soft p-4">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center gap-2.5 py-2">
                  <div className="skeleton h-3 w-3 rounded-full" />
                  <div className="skeleton h-3 flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
