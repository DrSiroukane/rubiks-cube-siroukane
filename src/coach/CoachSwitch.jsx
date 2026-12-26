import { Button, Card, CardContent, Typography } from "@mui/material";
import { coach } from "../lessons/words";
import { startCoaching, stopCoaching } from "./coaching";

// From the pages of a learner to those of a coach, and back. onSwitch gets the page that
// comes first there.
const CoachSwitch = ({ isCoach, onSwitch }) => {
  const words = isCoach ? coach.stop : coach.start;
  const change = () => {
    if (isCoach) stopCoaching();
    else startCoaching();
    onSwitch(isCoach ? "learn" : "teach");
  };
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" component="h2">
          {words.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          {words.text}
        </Typography>
        <Button variant="outlined" sx={{ minHeight: 44 }} onClick={change}>
          {words.button}
        </Button>
      </CardContent>
    </Card>
  );
};

export default CoachSwitch;
