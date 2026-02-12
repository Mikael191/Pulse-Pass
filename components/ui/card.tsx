import clsx from "clsx";

type CardProps = {
  children: React.ReactNode;
  className?: string;
};

export function Card({ children, className }: CardProps) {
  return (
    <section className={clsx("surface", className)}>
      {children}
    </section>
  );
}
