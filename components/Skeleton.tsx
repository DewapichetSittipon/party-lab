type Props = {
  className?: string;
};

const Skeleton = ({ className = "" }: Props) => (
  <div className={`skeleton rounded-lg ${className}`} />
);

export default Skeleton;
