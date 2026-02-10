import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Plus, BarChart3 } from 'lucide-react';
import { useTracker } from '../hooks/useQueries';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import AnonymousModeHint from '../components/AnonymousModeHint';
import TrackerHistory7Day from '../components/TrackerHistory7Day';
import { Switch } from '@/components/ui/switch';

export default function TrackerTab() {
  const { trackers, createTracker, checkIn, useTrackerHistory, isCreating, isCheckingIn } = useTracker();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newTrackerName, setNewTrackerName] = useState('');
  const [newTrackerDescription, setNewTrackerDescription] = useState('');

  const handleCreate = async () => {
    if (!newTrackerName.trim()) return;
    await createTracker({ name: newTrackerName, description: newTrackerDescription });
    setNewTrackerName('');
    setNewTrackerDescription('');
    setIsCreateOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Tracker
          </h2>
          <p className="text-muted-foreground mt-1">Track your daily habits and progress</p>
        </div>
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button className="transition-all duration-200 hover:scale-105 hover:shadow-glow">
              <Plus className="h-4 w-4 mr-2" />
              New Tracker
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Tracker</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="tracker-name">Name *</Label>
                <Input
                  id="tracker-name"
                  placeholder="e.g., Exercise, Reading, Meditation"
                  value={newTrackerName}
                  onChange={(e) => setNewTrackerName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tracker-description">Description (optional)</Label>
                <Textarea
                  id="tracker-description"
                  placeholder="What are you tracking?"
                  value={newTrackerDescription}
                  onChange={(e) => setNewTrackerDescription(e.target.value)}
                  rows={3}
                />
              </div>
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreate} disabled={!newTrackerName.trim() || isCreating}>
                  {isCreating ? 'Creating...' : 'Create Tracker'}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <AnonymousModeHint />

      {trackers.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <BarChart3 className="h-16 w-16 text-muted-foreground mb-4 opacity-50" />
            <h3 className="text-xl font-semibold mb-2">No trackers yet</h3>
            <p className="text-muted-foreground text-center mb-6">
              Create your first tracker to start building better habits
            </p>
            <Button onClick={() => setIsCreateOpen(true)} className="transition-all duration-200 hover:scale-105 hover:shadow-glow">
              <Plus className="h-4 w-4 mr-2" />
              Create First Tracker
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {trackers.map((tracker) => (
            <TrackerCard
              key={tracker.name}
              tracker={tracker}
              checkIn={checkIn}
              useTrackerHistory={useTrackerHistory}
              isCheckingIn={isCheckingIn}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function TrackerCard({
  tracker,
  checkIn,
  useTrackerHistory,
  isCheckingIn,
}: {
  tracker: { name: string; description: string };
  checkIn: (params: { trackerName: string; checked: boolean }) => Promise<void>;
  useTrackerHistory: (trackerName: string) => any;
  isCheckingIn: boolean;
}) {
  const { data: history = [], isLoading } = useTrackerHistory(tracker.name);
  
  // Check if today is already checked
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayTimestamp = BigInt(today.getTime() * 1_000_000); // Convert to nanoseconds
  
  const todayEntry = history.find(([timestamp]: [bigint, boolean]) => {
    const entryDate = new Date(Number(timestamp / BigInt(1_000_000)));
    entryDate.setHours(0, 0, 0, 0);
    return entryDate.getTime() === today.getTime();
  });
  
  const isTodayChecked = todayEntry ? todayEntry[1] : false;

  const handleToggle = async (checked: boolean) => {
    await checkIn({ trackerName: tracker.name, checked });
  };

  return (
    <Card className="transition-all duration-300 hover:shadow-glow hover:-translate-y-1 border-secondary/20 bg-gradient-to-br from-card to-secondary/5 hover:to-secondary/10">
      <CardHeader>
        <CardTitle className="transition-colors duration-200 hover:text-secondary">
          {tracker.name}
        </CardTitle>
        {tracker.description && (
          <CardDescription>{tracker.description}</CardDescription>
        )}
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between p-4 rounded-lg border bg-gradient-to-r from-muted/50 to-primary/10 transition-all duration-300 hover:shadow-md">
          <Label htmlFor={`today-${tracker.name}`} className="font-medium">
            Check in for today
          </Label>
          <Switch
            id={`today-${tracker.name}`}
            checked={isTodayChecked}
            onCheckedChange={handleToggle}
            disabled={isCheckingIn}
            className="transition-all duration-200"
          />
        </div>
        
        <div>
          <h4 className="text-sm font-medium mb-3">Last 7 Days</h4>
          <TrackerHistory7Day history={history} isLoading={isLoading} />
        </div>
      </CardContent>
    </Card>
  );
}
