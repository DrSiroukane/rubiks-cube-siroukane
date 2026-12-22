import { Button, Stack } from "@mui/material";

const MainMenu = ({ screens, onSelect }) => {
  return (
    <Stack spacing={2} sx={{ alignItems: "center", pt: 4 }}>
      {screens.map((screen) => (
        <Button
          key={screen.id}
          variant="contained"
          onClick={() => onSelect(screen)}
        >
          {screen.label}
        </Button>
      ))}
    </Stack>
  );
};

export default MainMenu;
