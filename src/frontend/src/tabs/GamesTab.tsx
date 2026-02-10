import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import TicTacToeGame from '../games/TicTacToeGame';

export default function GamesTab() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Games</h2>
        <p className="text-muted-foreground mt-1">Take a break and play a quick game</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Tic-Tac-Toe</CardTitle>
          <CardDescription>Classic game for two players</CardDescription>
        </CardHeader>
        <CardContent>
          <TicTacToeGame />
        </CardContent>
      </Card>
    </div>
  );
}
