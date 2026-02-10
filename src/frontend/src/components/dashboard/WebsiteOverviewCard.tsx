import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Globe, Clock, MapPin } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function WebsiteOverviewCard() {
  const [lastUpdated, setLastUpdated] = useState<string>('');

  useEffect(() => {
    const now = new Date();
    setLastUpdated(now.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }));
  }, []);

  const hostname = window.location.hostname;
  const origin = window.location.origin;
  const pathname = window.location.pathname;

  return (
    <Card className="dashboard-card border-dashboard-border bg-dashboard-surface/50 backdrop-blur-sm hover:bg-dashboard-surface/70 transition-all duration-300">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold flex items-center gap-2">
          <Globe className="h-4 w-4 text-dashboard-accent" />
          Website Overview
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-2">
          <div className="flex items-start gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground">Hostname</p>
              <p className="text-sm font-mono text-foreground truncate">{hostname}</p>
            </div>
          </div>
          
          <Separator className="bg-dashboard-border" />
          
          <div className="flex items-start gap-2">
            <Globe className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground">Origin</p>
              <p className="text-sm font-mono text-foreground truncate">{origin}</p>
            </div>
          </div>
          
          <Separator className="bg-dashboard-border" />
          
          <div className="flex items-start gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground">Path</p>
              <p className="text-sm font-mono text-foreground truncate">{pathname || '/'}</p>
            </div>
          </div>
        </div>

        {lastUpdated && (
          <>
            <Separator className="bg-dashboard-border" />
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              <span>Last updated: {lastUpdated}</span>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
