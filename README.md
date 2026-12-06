# Endgame — Chess Intelligence

A browser-based chess training studio with a playable classical chess engine, game analysis, an adaptive study queue, and an unofficial rating profile.

## Features

- Legal chess moves, castling, promotion, en passant, and game-end detection.
- Four engine difficulty options, hints, candidate lines, and position evaluation.
- Move-by-move analysis and mistake classification.
- PGN import/export and FEN practice positions.
- Game-specific learning topics that clear once completed.
- Local game history and heuristic player assessment.

## GitHub Pages

1. Create a public repository called Endgame on GitHub.
2. Upload the contents of this folder directly to the repository root. Keep index.html, app.js, chess.js, worker.js, and style.css together.
3. Commit to the main branch.
4. Under Settings > Pages, choose Deploy from a branch, select main and /(root), then Save.
5. Once deployment succeeds, open the published Pages URL shown in Settings.

## Local development

Serve the directory using a local HTTP server, e.g. `python -m http.server 8000`, and visit http://localhost:8000. Opening the HTML file directly is not recommended because browser worker security rules can prevent the engine from running.

## Data and limitations

The chess engine is an original, depth-limited classical engine, not Stockfish. Accuracy and rating estimates are heuristic and uncalibrated, not official FIDE ratings. Training progress is stored in each browser's localStorage, not on GitHub. Browser data does not sync across devices or domains. Do not use engine assistance during competitive or rated games.

No API keys or external services are required.
