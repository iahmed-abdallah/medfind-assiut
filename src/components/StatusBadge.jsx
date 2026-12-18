import { CheckCircle2, XCircle, Clock } from "lucide-react";

const STATUS_CONFIG = {
  available: {
    label: "متوفر",
    classes: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Icon: CheckCircle2,
  },
  unavailable: {
    label: "غير متوفر",
    classes: "bg-rose-50 text-rose-700 border-rose-200",
    Icon: XCircle,
  },
  needs_update: {
    label: "يحتاج إلى تحديث",
    classes: "bg-amber-50 text-amber-700 border-amber-200",
    Icon: Clock,
  },
};

export default function StatusBadge({ status }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.needs_update;
  const { label, classes, Icon } = config;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border whitespace-nowrap ${classes}`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" />
      <span>{label}</span>
    </span>
  );
}