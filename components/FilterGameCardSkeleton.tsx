type Props = {
  wide?: boolean;
};

const FilterGameCardSkeleton = ({ wide = false }: Props) => {
  if (wide) {
    return (
      <div className="flex rounded-xl overflow-hidden bg-surface-container-low border border-white/10">
        <div className="skeleton w-2/5 min-h-[220px] rounded-none" />
        <div className="flex flex-col gap-3 p-6 flex-1">
          <div className="skeleton h-3 w-32 rounded-full" />
          <div className="skeleton h-7 w-2/3 rounded" />
          <div className="skeleton h-4 w-full rounded" />
          <div className="skeleton h-4 w-3/4 rounded" />
          <div className="skeleton h-8 w-28 rounded-full mt-auto" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col rounded-xl overflow-hidden bg-surface-container-low border border-white/10">
      <div className="skeleton h-52 w-full rounded-none" />
      <div className="flex flex-col gap-3 p-5">
        <div className="skeleton h-6 w-3/4 rounded" />
        <div className="skeleton h-4 w-full rounded" />
        <div className="skeleton h-4 w-1/2 rounded" />
      </div>
    </div>
  );
};

export default FilterGameCardSkeleton;
