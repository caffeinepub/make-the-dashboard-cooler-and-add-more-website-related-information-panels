import { CheckCircle2, Circle } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface TrackerHistory7DayProps {
  history: Array<[bigint, boolean]>;
  isLoading: boolean;
}

export default function TrackerHistory7Day({ history, isLoading }: TrackerHistory7DayProps) {
  if (isLoading) {
    return (
      <div className="flex gap-2">
        {[...Array(7)].map((_, i) => (
          <Skeleton key={i} className="h-12 w-12 rounded-lg" />
        ))}
      </div>
    );
  }

  // Generate last 7 days
  const days: Date[] = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    date.setHours(0, 0, 0, 0);
    days.push(date);
  }

  // Map history to days
  const dayStatus = days.map((day) => {
    const dayTimestamp = BigInt(day.getTime() * 1_000_000);
    const entry = history.find(([timestamp]) => {
      const entryDate = new Date(Number(timestamp / BigInt(1_000_000)));
      entryDate.setHours(0, 0, 0, 0);
      return entryDate.getTime() === day.getTime();
    });
    return {
      date: day,
      checked: entry ? entry[1] : null,
    };
  });

  return (
    <div className="flex gap-2">
      {dayStatus.map(({ date, checked }, index) => {
        const isToday = index === 6;
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
        
        return (
          <div
            key={date.toISOString()}
            className="flex flex-col items-center gap-1 flex-1"
          >
            <div
              className={`w-full aspect-square rounded-lg border-2 flex items-center justify-center transition-colors ${
                checked === true
                  ? 'bg-primary border-primary text-primary-foreground'
                  : checked === false
                  ? 'bg-muted border-muted-foreground/20 text-muted-foreground'
                  : 'bg-background border-border text-muted-foreground'
              } ${isToday ? 'ring-2 ring-primary ring-offset-2' : ''}`}
            >
              {checked === true ? (
                <CheckCircle2 className="h-5 w-5" />
              ) : checked === false ? (
                <Circle className="h-5 w-5" />
              ) : (
                <Circle className="h-5 w-5 opacity-30" />
              )}
            </div>
            <span className="text-xs text-muted-foreground">{dayName}</span>
          </div>
        );
      })}
    </div>
  );
}
