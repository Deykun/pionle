import { type PropsWithChildren } from "react";
import { cn } from "@/utils/tailwind";

type Props = {
  className?: string;
  onClick: () => void;
};

const Button = ({ children, className, onClick }: PropsWithChildren<Props>) => {
  return (
    <button
      className={cn(
        "p-2 border-1 border-outline rounded-md",
        "text-center font-semibold",
        "cursor-pointer inline-flex justify-center items-center gap-2",
        "active:scale-[0.95] duration-400",
        {
          [className || ""]: className,
        }
      )}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
