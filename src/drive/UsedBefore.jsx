import { useState, useSyncExternalStore } from "react";
import { Button } from "@mui/material";
import { hasProgress, subscribeToAll } from "../home/backup";
import { app } from "../lessons/words";
import { isDriveOn } from "./clientId";
import DriveDialog from "./DriveDialog";

// For a new phone, on the first page and only while there is nothing yet.
const UsedBefore = () => {
  const isEmpty = !useSyncExternalStore(subscribeToAll, hasProgress);
  const [isOpen, setIsOpen] = useState(false);
  if (!isDriveOn() || (!isEmpty && !isOpen)) return null;
  return (
    <>
      <Button fullWidth sx={{ minHeight: 48 }} onClick={() => setIsOpen(true)}>
        {app.drive.usedBefore}
      </Button>
      {isOpen && <DriveDialog isBack onClose={() => setIsOpen(false)} />}
    </>
  );
};

export default UsedBefore;
