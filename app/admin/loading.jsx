export default function AdminLoading() {
  return (
    <div className="space-y-6">
      {/* عنوان */}
      <div className="space-y-3">
        <div className="skeleton h-7 w-32" />
        <div className="skeleton h-8 w-64" />
        <div className="skeleton h-4 w-full max-w-md" />
      </div>

      {/* کارت‌های آمار */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="skeleton h-[92px]" />
        ))}
      </div>

      {/* نمودار + جدول */}
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="skeleton h-[240px] lg:col-span-3" />
        <div className="skeleton h-[240px] lg:col-span-2" />
      </div>

      {/* جدول اصلی */}
      <div className="skeleton h-[300px]" />
    </div>
  );
}
