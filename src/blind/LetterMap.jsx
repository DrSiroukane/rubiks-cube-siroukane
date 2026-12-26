import { useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import { StyledLessonText } from "../LessonPanel.styles";
import LessonText from "../LessonText";
import LetterNet from "./LetterNet";
import { getBlindWords } from "./blindWords";

// All the letters on a solved cube, for who cannot remember one of them.
const LetterMap = ({ letterKind = "mini" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const words = getBlindWords(letterKind);
  const close = () => setIsOpen(false);
  return (
    <>
      <Button
        size="small"
        aria-haspopup="dialog"
        sx={{ flexShrink: 0, minHeight: 44 }}
        onClick={() => setIsOpen(true)}
      >
        {words.map}
      </Button>
      <Dialog open={isOpen} fullWidth maxWidth="xs" onClose={close}>
        <DialogTitle>{words.mapTitle}</DialogTitle>
        <DialogContent>
          <LetterNet letterKind={letterKind} title={words.mapTitle} />
          <StyledLessonText>
            <p>
              <LessonText>{words.mapText}</LessonText>
            </p>
          </StyledLessonText>
        </DialogContent>
        <DialogActions>
          <Button onClick={close}>{words.close}</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default LetterMap;
