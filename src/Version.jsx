import Typography from "@mui/material/Typography";
import packageJson from "../package.json";

const Version = () => {
  return (
    <Typography variant="caption" color="text.secondary">
      {`version: ${packageJson.version}`}
    </Typography>
  );
};

export default Version;
