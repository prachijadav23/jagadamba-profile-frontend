import { cn } from "@/lib/utils";

export function Badge({
  children,
  variant = "orange",
  className,
}: {
  children: React.ReactNode;
  variant?: "orange" | "blue" | "light";
  className?: string;
}) {
  const styles = {
    orange: "bg-[#EBF2FA] text-[#0C2340] border-[#133E87]/30",
    blue: "bg-[#EBF2FA] text-[#0C2340] border-[#133E87]/30",
    light: "bg-white/10 text-white border-white/20",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.06em]",
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

export function Card({
  children,
  className,
  hover = true,
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-card border border-hairline-light bg-white p-6 shadow-subtle transition-all duration-300 ease-engineered",
        hover && "hover:-translate-y-1 hover:border-[#133E87]/40 hover:shadow-card-hover",
        className
      )}
    >
      {children}
    </div>
  );
}

export function SpecList({
  items,
  light = false,
}: {
  items: readonly { label: string; value: string }[];
  light?: boolean;
}) {
  return (
    <dl className={cn("divide-y", light ? "divide-white/10" : "divide-hairline-light")}>
      {items.map((item) => (
        <div key={item.label} className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
          <dt className={cn("text-sm font-medium", light ? "text-white/55" : "text-ink-muted")}>
            {item.label}
          </dt>
          <dd className={cn("text-[15px] font-semibold sm:text-right", light ? "text-white" : "text-ink-primary")}>
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function DataTable({
  columns,
  rows,
}: {
  columns: string[];
  rows: (string | React.ReactNode)[][];
}) {
  return (
    <div className="overflow-x-auto rounded-card border border-hairline-light">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <thead>
          <tr className="bg-[#0C2340]">
            {columns.map((col) => (
              <th
                key={col}
                className="px-5 py-3.5 font-display text-xs font-bold uppercase tracking-[0.06em] text-white"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              className={cn(
                "border-b border-hairline-light last:border-0",
                i % 2 === 1 && "bg-surface-secondary/60"
              )}
            >
              {row.map((cell, j) => (
                <td key={j} className="px-5 py-3.5 align-top text-ink-secondary">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-[15px] leading-relaxed text-ink-secondary">
      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#133E87]" />
      <div className="min-w-0 flex-1">{children}</div>
    </li>
  );
}
