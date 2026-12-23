import { useRef, useState } from "react";
import {
  Alert,
  Button,
  Card,
  CardContent,
  Stack,
  Typography,
} from "@mui/material";
import { app } from "../lessons/words";
import { downloadBackup, readBackup } from "./backup";

// isEmpty: there is no progress to save yet.
const BackupCard = ({ isEmpty }) => {
  const inputRef = useRef(null);
  const [message, setMessage] = useState(null);
  const words = app.backup;

  const save = () => {
    downloadBackup();
    setMessage({ severity: "success", text: words.saved });
  };

  const bringBack = async (event) => {
    const input = event.target;
    const [file] = input.files;
    if (!file) return;
    let isRead = false;
    try {
      isRead = readBackup(await file.text());
    } catch (error) {
      console.warn("Failed to read the file:", error);
    }
    // So that the same file can be chosen again.
    input.value = "";
    setMessage(
      isRead
        ? { severity: "success", text: words.isBack }
        : { severity: "error", text: words.wrongFile }
    );
  };

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" component="h2">
          {words.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
          {words.why}
        </Typography>
        <Stack spacing={1}>
          <Button
            variant="contained"
            sx={{ minHeight: 48 }}
            disabled={isEmpty}
            onClick={save}
          >
            {words.save}
          </Button>
          <Button
            variant="outlined"
            sx={{ minHeight: 48 }}
            onClick={() => inputRef.current.click()}
          >
            {words.bringBack}
          </Button>
          <input
            ref={inputRef}
            type="file"
            // Not every phone knows the first one.
            accept="application/json,.json"
            aria-label={words.bringBack}
            hidden
            onChange={bringBack}
          />
          {message && (
            <Alert severity={message.severity} role="status">
              {message.text}
            </Alert>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
};

export default BackupCard;
