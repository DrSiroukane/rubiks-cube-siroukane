import { Button, Stack } from "@mui/material"

const MainMenu = ({ screens, onSelect }) => {
  return (
    <Stack
      direction="column"
      justifyContent="center"
      alignItems="center"
      spacing={2}
      mt={4}
    >
      {screens.map(screen => (
        <Button key={screen.id} variant="contained" onClick={() => onSelect(screen)}>
          {screen.label}
        </Button>
      ))}
    </Stack>
  )
}

export default MainMenu
