import { CheckCircle as DoneIcon } from "@mui/icons-material";
import { Button, Typography } from "@mui/material";
import {
  StyledControls,
  StyledPanel,
  StyledRow,
  StyledWords,
} from "../Screen.styles";
import TopBar from "../TopBar";
import { review } from "../lessons/words";
import { useReviews } from "./useReviews";

const ReviewDone = ({ onBack }) => {
  const { next } = useReviews();
  return (
    <>
      <TopBar title={review.title} onBack={onBack} />
      <StyledPanel>
        <StyledWords style={{ alignItems: "center", textAlign: "center" }}>
          <DoneIcon color="success" fontSize="large" />
          <Typography variant="h6" component="h2">
            {review.done}
          </Typography>
          {next && (
            <Typography>{review.next(next.days, next.count)}</Typography>
          )}
          <Typography color="text.secondary">{review.enough}</Typography>
        </StyledWords>
        <StyledControls>
          <StyledRow>
            <Button variant="contained" onClick={onBack}>
              {review.close}
            </Button>
          </StyledRow>
        </StyledControls>
      </StyledPanel>
    </>
  );
};

export default ReviewDone;
