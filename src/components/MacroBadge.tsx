import { cn } from "@/lib/utils";

interface MacroBadgeProps {
  label: string;
  value: number;
  unit?: string;
  highlight?: boolean;
  className?: string;
}

const MacroBadge = ({ label, value, unit = "g", highlight = false, className }: MacroBadgeProps) => (
  <div
    className={cn(
      "flex flex-col items-center rounded-md px-2.5 py-1 text-center",
      highlight ? "bg-primary/15 text-primary" : "bg-secondary text-muted-foreground",
      className
    )}
  >
    <span className="text-sm font-bold leading-tight">
      {value}
      {unit}
    </span>
    <span className="text-[10px] uppercase tracking-wider">{label}</span>
  </div>
);

export default MacroBadge;
