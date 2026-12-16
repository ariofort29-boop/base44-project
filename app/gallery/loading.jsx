export default function GalleryLoading() {
  return (
    <div className="wrap py-16">
      <div className="skeleton mb-6 h-8 w-56" />
      <div className="columns-2 gap-3 md:columns-3 lg:columns-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="skeleton mb-3 h-40 w-full" />
        ))}
      </div>
    </div>
  );
}
