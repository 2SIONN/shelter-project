import { Badge } from "@/components/ui/badge";

interface StatusBadgeProps {
  status: "available" | "pending" | "adopted" | "approved" | "rejected";
}

const statusConfig = {
  available: {
    label: "입양대기",
    className: "bg-primary text-primary-foreground",
  },
  pending: {
    label: "검토중",
    className: "bg-pending text-pending-foreground",
  },
  adopted: {
    label: "입양완료",
    className: "bg-muted text-muted-foreground",
  },
  approved: {
    label: "승인됨",
    className: "bg-approved text-approved-foreground",
  },
  rejected: {
    label: "거절됨",
    className: "bg-rejected text-rejected-foreground",
  },
};

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  const config = statusConfig[status];
  
  return (
    <Badge className={config.className}>
      {config.label}
    </Badge>
  );
};
