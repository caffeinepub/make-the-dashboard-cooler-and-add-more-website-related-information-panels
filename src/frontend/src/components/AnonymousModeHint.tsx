import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Info, LogIn } from 'lucide-react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';

export default function AnonymousModeHint() {
  const { identity, login, isLoggingIn } = useInternetIdentity();
  const isAnonymous = !identity || identity.getPrincipal().isAnonymous();

  if (!isAnonymous) return null;

  return (
    <Alert className="border-accent/50 bg-accent/10">
      <Info className="h-4 w-4 text-accent-foreground" />
      <AlertDescription className="flex items-center justify-between gap-4">
        <span className="text-sm">
          You're using anonymous mode. Your data is stored locally. Login to sync across devices.
        </span>
        <Button onClick={login} disabled={isLoggingIn} size="sm" variant="outline">
          <LogIn className="h-4 w-4 mr-2" />
          {isLoggingIn ? 'Connecting...' : 'Login'}
        </Button>
      </AlertDescription>
    </Alert>
  );
}
