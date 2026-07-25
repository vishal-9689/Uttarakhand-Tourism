import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("skeleton rounded-2xl", className)} />;
}

export function CardSkeleton() {
  return (
    <div className="glass-card overflow-hidden p-3">
      <Skeleton className="h-48 w-full rounded-2xl" />
      <div className="space-y-3 p-3">
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-3 w-1/2" />
        <Skeleton className="h-3 w-full" />
      </div>
    </div>
  );
}
