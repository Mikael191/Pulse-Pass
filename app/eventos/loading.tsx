export default function EventsLoading() {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="surface overflow-hidden p-0">
          <div className="skeleton h-48" />
          <div className="space-y-3 p-5">
            <div className="skeleton h-4 rounded" />
            <div className="skeleton h-4 rounded" />
            <div className="skeleton h-10 rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
}
