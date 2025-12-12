import React, { useState } from "react";
import {
  Box,
  Button,
  Chip,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

type Cell = "" | "X" | "O";

const WIN_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export default function TicTacToeApp(): React.JSX.Element {
  const [board, setBoard] = useState<Cell[]>(Array(9).fill(""));
  const [turn, setTurn] = useState<Cell>("X");
  const [scores, setScores] = useState({ X: 0, O: 0, Draws: 0 });
  const [winner, setWinner] = useState<Cell | "Draw" | null>(null);
  const [winningLine, setWinningLine] = useState<number[] | null>(null);

  function checkWinner(b: Cell[]) {
    for (const line of WIN_COMBINATIONS) {
      const [a, c, d] = line;
      if (b[a] && b[a] === b[c] && b[a] === b[d]) {
        return { player: b[a], line } as { player: Cell; line: number[] };
      }
    }
    if (b.every(Boolean)) return { player: "Draw" as const };
    return null;
  }

  function handleClick(idx: number) {
    if (board[idx] || winner) return;
    const nb = [...board] as Cell[];
    nb[idx] = turn;
    setBoard(nb);
    const result = checkWinner(nb);
    if (result) {
      if (result.player === "Draw") {
        setWinner("Draw");
        setScores((s) => ({ ...s, Draws: s.Draws + 1 }));
      } else {
        setWinner(result.player);
        setWinningLine(result.line);
        setScores((s) => ({ ...s, [result.player]: (s as any)[result.player] + 1 }));
      }
    } else {
      setTurn((t) => (t === "X" ? "O" : "X"));
    }
  }

  function restartRound() {
    setBoard(Array(9).fill(""));
    setWinner(null);
    setWinningLine(null);
    setTurn("X");
  }

  function resetAll() {
    setBoard(Array(9).fill(""));
    setWinner(null);
    setWinningLine(null);
    setTurn("X");
    setScores({ X: 0, O: 0, Draws: 0 });
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width:"100vw",
        backgroundColor: "#d66",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 4,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          width: 360,
          borderRadius: 2,
          p: 3,
          textAlign: "center",
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          Tic-Tac-Toe
        </Typography>

        <Stack direction="row" spacing={1} justifyContent="center" sx={{ mt: 1 }}>
          <Chip label={`X: ${scores.X}`} size="small" />
          <Chip label={`Draws: ${scores.Draws}`} size="small" />
          <Chip label={`O: ${scores.O}`} size="small" />
        </Stack>

        <Typography sx={{ mt: 1, mb: 1, fontSize: 12 }}>
          {winner
            ? winner === "Draw"
              ? "Result: Draw"
              : `Winner: ${winner}`
            : `Turn: ${turn}`}
        </Typography>

        <Grid container spacing={1} sx={{ width: 240, margin: "0 auto", mt: 1 }}>
          {board.map((cell, idx) => {
            const isWinning = winningLine?.includes(idx) ?? false;
            return (
              <Grid size={{xs:4}} key={idx}>
                <Paper
                  onClick={() => handleClick(idx)}
                  elevation={1}
                  sx={{
                    height: 64,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: cell || winner ? "default" : "pointer",
                    border: isWinning ? "3px solid #3fcf84" : "1px solid #eee",
                    bgcolor: "white",
                    borderRadius: 1,
                    userSelect: "none",
                    fontSize: 20,
                    fontWeight: 700,
                  }}
                >
                  {cell}
                </Paper>
              </Grid>
            );
          })}
        </Grid>

        <Stack direction="row" spacing={1} justifyContent="center" sx={{ mt: 2 }}>
          {winner ? (
            <Button variant="contained" size="small" onClick={restartRound}>
              Play Again
            </Button>
          ) : (
            <Button variant="contained" size="small" onClick={restartRound}>
              Restart Round
            </Button>
          )}

          <Button variant="outlined" size="small" onClick={resetAll}>
            Reset All
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}
