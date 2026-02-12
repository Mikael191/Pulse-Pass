import { Skeleton } from "@/components/ui/skeleton";

export default function EventLoading() {
  return (
    <section className="surface overflow-hidden p-0">
      <Skeleton className="h-72 rounded-none" />
      <div className="space-y-3 p-6">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-80 w-full" />
      </div>
    </section>
  );
}
