import { Button, Card, CardContent, Typography } from "@mui/material";
import { review } from "../lessons/words";
import { useReviews } from "./useReviews";

// Not shown until there is something to review, to keep the start simple.
const ReviewCard = ({ onStart }) => {
  const { due, next } = useReviews();
  if (due.length === 0 && !next) return null;

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" component="h2">
          {review.title}
        </Typography>
        {due.length > 0 ? (
          <>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
              {review.toDo(due.length)}
            </Typography>
            <Button
              fullWidth
              size="large"
              variant="contained"
              sx={{ minHeight: 48 }}
              onClick={onStart}
            >
              {review.start}
            </Button>
          </>
        ) : (
          <Typography variant="body2" color="text.secondary">
            {review.done} {review.next(next.days, next.count)}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

export default ReviewCard;
