import clsx from "clsx";

type BadgeProps = {
  children: React.ReactNode;
  tone?: "blue" | "gray" | "green" | "orange";
  className?: string;
};

const toneClassName = {
  blue: "border-blue-200 bg-blue-50 text-blue-700",
  gray: "border-slate-200 bg-slate-100 text-slate-700",
  green: "border-emerald-200 bg-emerald-50 text-emerald-700",
  orange: "border-orange-200 bg-orange-50 text-orange-700",
};

export function Badge({ children, tone = "gray", className }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold",
        toneClassName[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
