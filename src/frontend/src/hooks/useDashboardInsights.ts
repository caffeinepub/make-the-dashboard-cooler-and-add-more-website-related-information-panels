import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import { useInternetIdentity } from './useInternetIdentity';
import { useTracker } from './useQueries';

export function useDashboardInsights() {
  const { actor, isFetching: actorFetching } = useActor();
  const { identity } = useInternetIdentity();
  const { trackers } = useTracker();
  const isAnonymous = !identity || identity.getPrincipal().isAnonymous();

  // Get authentication status
  const authStatus = {
    isAnonymous,
    principal: identity?.getPrincipal().toString() || '',
    principalPreview: identity?.getPrincipal().toString().slice(0, 12) + '...' || 'Anonymous',
  };

  // Fetch dashboard widgets from backend
  const widgetsQuery = useQuery({
    queryKey: ['dashboard-widgets', isAnonymous],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getDashboardWidgets(isAnonymous);
    },
    enabled: !!actor && !actorFetching,
  });

  // Parse widgets for easy access
  const widgets = widgetsQuery.data || [];
  const weeklyCheckInsWidget = widgets.find(w => w.widgetType === 'Weekly Check-Ins');
  const mostRecentTrackerWidget = widgets.find(w => w.widgetType === 'Most Recent Tracker');

  return {
    authStatus,
    weeklyCheckIns: weeklyCheckInsWidget?.data || '0 check-ins this week',
    mostRecentTracker: mostRecentTrackerWidget?.data || null,
    totalTrackers: trackers.length,
    isLoading: widgetsQuery.isLoading,
    isError: widgetsQuery.isError,
  };
}
