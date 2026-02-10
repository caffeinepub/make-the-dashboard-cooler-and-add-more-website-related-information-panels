import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, Target, Activity } from 'lucide-react';
import { useDashboardInsights } from '@/hooks/useDashboardInsights';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';

export default function TrackerInsightsCard() {
  const { weeklyCheckIns, mostRecentTracker, totalTrackers, isLoading } = useDashboardInsights();

  if (isLoading) {
    return (
      <Card className="dashboard-card border-dashboard-border bg-dashboard-surface/50">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            Tracker Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-24 w-full" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="dashboard-card border-dashboard-border bg-dashboard-surface/50 backdrop-blur-sm hover:bg-dashboard-surface/70 transition-all duration-300">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-dashboard-accent" />
          Tracker Insights
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Weekly Activity</span>
          </div>
          <span className="text-lg font-bold text-dashboard-accent">
            {weeklyCheckIns.split(' ')[0]}
          </span>
        </div>

        <Separator className="bg-dashboard-border" />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Target className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Total Trackers</span>
          </div>
          <span className="text-lg font-bold text-foreground">
            {totalTrackers}
          </span>
        </div>

        {mostRecentTracker && (
          <>
            <Separator className="bg-dashboard-border" />
            <div className="pt-1">
              <p className="text-xs text-muted-foreground mb-1">Most Recent</p>
              <p className="text-sm text-foreground font-medium truncate">
                {mostRecentTracker.split(' - ')[0]}
              </p>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
