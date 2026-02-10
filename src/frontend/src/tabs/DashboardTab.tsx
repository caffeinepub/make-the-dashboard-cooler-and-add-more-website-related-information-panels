import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FileText, BarChart3, TrendingUp, Sparkles } from 'lucide-react';
import { useNotes } from '../hooks/useQueries';
import { useTracker } from '../hooks/useQueries';
import { Skeleton } from '@/components/ui/skeleton';
import AnonymousModeHint from '../components/AnonymousModeHint';
import DashboardSectionHeader from '../components/dashboard/DashboardSectionHeader';
import WebsiteOverviewCard from '../components/dashboard/WebsiteOverviewCard';
import AuthStatusCard from '../components/dashboard/AuthStatusCard';
import TrackerInsightsCard from '../components/dashboard/TrackerInsightsCard';

export default function DashboardTab() {
  const { notes, isLoading: notesLoading } = useNotes();
  const { trackers } = useTracker();

  const recentNotes = notes.slice(0, 5);

  return (
    <div className="dashboard-wrapper space-y-8">
      {/* Hero Header */}
      <div className="dashboard-hero">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-dashboard-accent to-dashboard-accent/60 shadow-lg">
            <Sparkles className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-dashboard-accent via-dashboard-accent/80 to-foreground bg-clip-text text-transparent">
              Dashboard
            </h2>
            <p className="text-muted-foreground mt-1">
              Your productivity command center
            </p>
          </div>
        </div>
      </div>

      <AnonymousModeHint />

      {/* Top Stats Grid */}
      <div className="grid gap-5 md:grid-cols-3">
        {/* Notes Summary */}
        <Card className="dashboard-card dashboard-stat-card border-dashboard-border bg-gradient-to-br from-dashboard-surface/80 to-dashboard-surface/40 backdrop-blur-sm hover:shadow-dashboard-glow hover:-translate-y-1 transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Notes</CardTitle>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-dashboard-accent/10">
              <FileText className="h-5 w-5 text-dashboard-accent" />
            </div>
          </CardHeader>
          <CardContent>
            {notesLoading ? (
              <Skeleton className="h-10 w-20" />
            ) : (
              <div className="text-3xl font-bold text-foreground">
                {notes.length}
              </div>
            )}
            <p className="text-xs text-muted-foreground mt-2">
              {notes.length === 0 ? 'No notes yet' : 'Stored securely'}
            </p>
          </CardContent>
        </Card>

        {/* Tracker Summary */}
        <Card className="dashboard-card dashboard-stat-card border-dashboard-border bg-gradient-to-br from-dashboard-surface/80 to-dashboard-surface/40 backdrop-blur-sm hover:shadow-dashboard-glow hover:-translate-y-1 transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Trackers</CardTitle>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-dashboard-accent/10">
              <BarChart3 className="h-5 w-5 text-dashboard-accent" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">
              {trackers.length}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {trackers.length === 0 ? 'Create your first tracker' : 'Tracking your habits'}
            </p>
          </CardContent>
        </Card>

        {/* Activity Summary */}
        <Card className="dashboard-card dashboard-stat-card border-dashboard-border bg-gradient-to-br from-dashboard-surface/80 to-dashboard-surface/40 backdrop-blur-sm hover:shadow-dashboard-glow hover:-translate-y-1 transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Activity</CardTitle>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-dashboard-accent/10">
              <TrendingUp className="h-5 w-5 text-dashboard-accent" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">
              {notes.length + trackers.length}
            </div>
            <p className="text-xs text-muted-foreground mt-2">Combined items</p>
          </CardContent>
        </Card>
      </div>

      {/* Insights Row */}
      <div className="grid gap-5 md:grid-cols-3">
        <WebsiteOverviewCard />
        <AuthStatusCard />
        <TrackerInsightsCard />
      </div>

      {/* Content Sections */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Notes */}
        <Card className="dashboard-card border-dashboard-border bg-dashboard-surface/30 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
          <CardHeader>
            <DashboardSectionHeader
              title="Recent Notes"
              description="Your latest notes at a glance"
            />
          </CardHeader>
          <CardContent>
            {notesLoading ? (
              <div className="space-y-3">
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
              </div>
            ) : recentNotes.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <FileText className="h-12 w-12 mx-auto mb-3 opacity-30" />
                <p className="text-sm">No notes yet. Create your first note in the Notes tab!</p>
              </div>
            ) : (
              <div className="space-y-2">
                {recentNotes.map(([title, body]) => (
                  <div
                    key={title}
                    className="flex items-start gap-3 p-4 rounded-xl border border-dashboard-border bg-card/50 hover:bg-card/80 hover:border-dashboard-accent/30 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 cursor-pointer group"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-dashboard-accent/10 flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
                      <FileText className="h-4 w-4 text-dashboard-accent" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm truncate text-foreground">{title}</h4>
                      <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{body}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Trackers Overview */}
        <Card className="dashboard-card border-dashboard-border bg-dashboard-surface/30 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
          <CardHeader>
            <DashboardSectionHeader
              title="Your Trackers"
              description="Habits you're currently tracking"
            />
          </CardHeader>
          <CardContent>
            {trackers.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <BarChart3 className="h-12 w-12 mx-auto mb-3 opacity-30" />
                <p className="text-sm">No trackers yet. Create your first tracker in the Tracker tab!</p>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {trackers.map((tracker) => (
                  <Badge 
                    key={tracker.name} 
                    variant="secondary" 
                    className="px-4 py-2 text-sm transition-all duration-200 hover:scale-105 hover:shadow-md bg-dashboard-accent/10 text-dashboard-accent border-dashboard-accent/20 hover:bg-dashboard-accent/20 hover:border-dashboard-accent/40"
                  >
                    {tracker.name}
                  </Badge>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
