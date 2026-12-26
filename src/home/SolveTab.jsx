import { Card, CardActionArea, Typography } from "@mui/material";
import { app } from "../lessons/words";
import { PYRAMID } from "../pyramid/pyramidMoves";
import { StyledPuzzleHeader, StyledTiles } from "./Home.styles";
import PuzzleIcon from "./PuzzleIcon";

const ICON_SIZES = {
  own: 3,
  cube3: 3,
  cube2: 2,
  [`cube${PYRAMID}`]: PYRAMID,
  cube4: 4,
  cube5: 5,
  example: 3,
};

const SolveTab = ({ onOpenScreen }) => (
  <StyledTiles>
    {Object.entries(ICON_SIZES).map(([id, size]) => (
      <Card key={id}>
        <CardActionArea onClick={() => onOpenScreen(id)}>
          <StyledPuzzleHeader>
            <PuzzleIcon puzzle={size} />
            <div>
              <Typography variant="h6" component="h2">
                {app.screens[id].title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {app.screens[id].details}
              </Typography>
            </div>
          </StyledPuzzleHeader>
        </CardActionArea>
      </Card>
    ))}
  </StyledTiles>
);

export default SolveTab;
