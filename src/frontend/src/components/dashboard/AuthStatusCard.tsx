import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, User } from 'lucide-react';
import { useDashboardInsights } from '@/hooks/useDashboardInsights';
import { Skeleton } from '@/components/ui/skeleton';

export default function AuthStatusCard() {
  const { authStatus, isLoading } = useDashboardInsights();

  if (isLoading) {
    return (
      <Card className="dashboard-card border-dashboard-border bg-dashboard-surface/50">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Authentication
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-20 w-full" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="dashboard-card border-dashboard-border bg-dashboard-surface/50 backdrop-blur-sm hover:bg-dashboard-surface/70 transition-all duration-300">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold flex items-center gap-2">
          <Shield className="h-4 w-4 text-dashboard-accent" />
          Authentication
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Status</span>
          <Badge 
            variant={authStatus.isAnonymous ? 'outline' : 'default'}
            className={authStatus.isAnonymous 
              ? 'bg-muted text-muted-foreground' 
              : 'bg-dashboard-accent/20 text-dashboard-accent border-dashboard-accent/30'
            }
          >
            {authStatus.isAnonymous ? 'Anonymous' : 'Authenticated'}
          </Badge>
        </div>
        
        {!authStatus.isAnonymous && (
          <div className="pt-2 border-t border-dashboard-border">
            <div className="flex items-start gap-2">
              <User className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground mb-1">Principal ID</p>
                <p className="text-xs font-mono text-foreground break-all">
                  {authStatus.principalPreview}
                </p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
