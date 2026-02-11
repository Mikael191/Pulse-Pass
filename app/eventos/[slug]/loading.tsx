export default function EventLoading() {
  return (
    <section className="surface overflow-hidden p-0">
      <div className="skeleton h-72" />
      <div className="grid gap-6 p-6 md:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-3">
          <div className="skeleton h-7 rounded" />
          <div className="skeleton h-5 rounded" />
          <div className="skeleton h-5 rounded" />
        </div>
        <div className="skeleton h-48 rounded-xl" />
      </div>
    </section>
  );
}
