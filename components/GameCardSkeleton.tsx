import Skeleton from "@/components/Skeleton";

const GameCardSkeleton = () => (
  <div className="flex flex-col rounded-xl overflow-hidden bg-surface-container-low border border-white/10">
    <Skeleton className="h-52 w-full rounded-none" />
    <div className="flex flex-col gap-3 p-5 pb-6">
      <Skeleton className="h-6 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-2/3" />
    </div>
  </div>
);

export default GameCardSkeleton;
