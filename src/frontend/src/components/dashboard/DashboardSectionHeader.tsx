import { ReactNode } from 'react';

interface DashboardSectionHeaderProps {
  title: string;
  description?: string;
  action?: ReactNode;
}

export default function DashboardSectionHeader({ title, description, action }: DashboardSectionHeaderProps) {
  return (
    <div className="flex items-start justify-between mb-4">
      <div>
        <h3 className="text-lg font-semibold tracking-tight text-foreground">{title}</h3>
        {description && (
          <p className="text-sm text-muted-foreground mt-0.5">{description}</p>
        )}
      </div>
      {action && <div className="flex-shrink-0">{action}</div>}
    </div>
  );
}
