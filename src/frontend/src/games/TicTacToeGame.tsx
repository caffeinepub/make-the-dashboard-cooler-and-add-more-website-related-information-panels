import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { RotateCcw } from 'lucide-react';

type Player = 'X' | 'O' | null;

export default function TicTacToeGame() {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<'X' | 'O'>('X');
  const [winner, setWinner] = useState<Player | 'draw' | null>(null);

  const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const checkWinner = (newBoard: Player[]): Player | 'draw' | null => {
    for (const combo of winningCombinations) {
      const [a, b, c] = combo;
      if (newBoard[a] && newBoard[a] === newBoard[b] && newBoard[a] === newBoard[c]) {
        return newBoard[a];
      }
    }
    if (newBoard.every((cell) => cell !== null)) {
      return 'draw';
    }
    return null;
  };

  const handleClick = (index: number) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const gameWinner = checkWinner(newBoard);
    if (gameWinner) {
      setWinner(gameWinner);
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setWinner(null);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="text-center">
        {winner ? (
          <div className="space-y-2 animate-slide-up">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {winner === 'draw' ? "It's a Draw!" : `Player ${winner} Wins!`}
            </h3>
            <Button 
              onClick={resetGame} 
              variant="outline"
              className="transition-all duration-200 hover:scale-105 hover:shadow-md"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Play Again
            </Button>
          </div>
        ) : (
          <p className="text-lg font-medium">
            Current Player: <span className="text-primary font-bold">{currentPlayer}</span>
          </p>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2 w-full max-w-xs">
        {board.map((cell, index) => (
          <button
            key={index}
            onClick={() => handleClick(index)}
            className={`aspect-square rounded-lg border-2 text-4xl font-bold transition-all duration-300 ${
              cell
                ? 'bg-gradient-to-br from-primary/20 to-secondary/20 border-primary shadow-glow scale-95'
                : 'bg-muted hover:bg-gradient-to-br hover:from-accent/10 hover:to-primary/10 border-border hover:border-primary hover:shadow-md hover:scale-105'
            } ${winner ? 'cursor-not-allowed opacity-50' : 'cursor-pointer active:scale-90'}`}
            disabled={!!winner || !!cell}
          >
            <span className={cell ? 'animate-slide-up' : ''}>{cell}</span>
          </button>
        ))}
      </div>

      <div className="text-sm text-muted-foreground text-center max-w-md">
        <p className="font-medium mb-2">How to Play:</p>
        <p>Players take turns placing X or O on the grid. Get three in a row (horizontal, vertical, or diagonal) to win!</p>
      </div>
    </div>
  );
}
