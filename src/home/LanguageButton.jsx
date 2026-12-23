import { useState } from "react";
import { Translate as LanguageIcon } from "@mui/icons-material";
import { IconButton, Menu, MenuItem } from "@mui/material";
import { LANGUAGES, chooseLanguage, getLanguage, ui } from "../lessons/words";

// Each language is in its own words, so that everybody can find it.
const LanguageButton = () => {
  const [anchor, setAnchor] = useState(null);

  const choose = (language) => {
    setAnchor(null);
    chooseLanguage(language);
  };

  return (
    <>
      <IconButton
        color="inherit"
        aria-label={ui.language}
        title={ui.language}
        aria-haspopup="menu"
        onClick={(event) => setAnchor(event.currentTarget)}
      >
        <LanguageIcon />
      </IconButton>
      <Menu
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={() => setAnchor(null)}
      >
        {Object.entries(LANGUAGES).map(([language, { name }]) => (
          <MenuItem
            key={language}
            lang={language}
            selected={language === getLanguage()}
            onClick={() => choose(language)}
          >
            {name}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};

export default LanguageButton;
