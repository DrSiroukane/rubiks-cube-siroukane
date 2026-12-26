import { useState } from "react";
import { Typography } from "@mui/material";
import { ui } from "../lessons/words";
import { StyledLevelButton, StyledLevelList } from "./LevelList.styles";
import RealName from "./RealName";

// For a computer: the levels on one side, and what one of them has beside it. Rows that
// open below each other would be long and nearly empty there.
// levels: [{ level, realName, details }]. children: a function that shows a level.
const LevelList = ({ levels, firstLevel, children }) => {
  const [chosen, setChosen] = useState(firstLevel ?? levels[0].level);
  return (
    <StyledLevelList>
      <ul>
        {levels.map(({ level, realName, details }) => (
          <li key={level}>
            <StyledLevelButton
              type="button"
              aria-pressed={level === chosen}
              onClick={() => setChosen(level)}
            >
              <Typography component="span">{ui.levels[level]}</Typography>
              <span>
                <RealName>{realName}</RealName>
                <Typography
                  component="span"
                  variant="body2"
                  color="text.secondary"
                >
                  {details}
                </Typography>
              </span>
            </StyledLevelButton>
          </li>
        ))}
      </ul>
      {/* A new one for each level, so that nothing stays from the one before. */}
      <section key={chosen} aria-label={ui.levels[chosen]}>
        {children(chosen)}
      </section>
    </StyledLevelList>
  );
};

export default LevelList;
