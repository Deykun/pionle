type Props = {
  className?: string;
};

const Icon = ({ className }: Props) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
  >
    <path
      fill="currentColor"
      d="M15.121 12a1 1 0 0 1-.293.707l-4.242 4.243a1 1 0 0 1-1.414-1.414L12.707 12 9.172 8.464a1 1 0 0 1 1.414-1.414l4.242 4.243a1 1 0 0 1 .293.707"
    />
  </svg>
);

export default Icon;
