import {
  FitnessCenter as PractiseIcon,
  Person as MeIcon,
  School as LearnIcon,
  ViewInAr as SolveIcon,
} from "@mui/icons-material";
import {
  BottomNavigation,
  BottomNavigationAction,
  Paper,
  Typography,
} from "@mui/material";
import DriveNotice from "../drive/DriveNotice";
import { app } from "../lessons/words";
import { StyledBrand, StyledHeading, StyledHome } from "./Home.styles";
import AppearanceButton from "./AppearanceButton";
import LanguageButton from "./LanguageButton";
import LearnTab from "./LearnTab";
import MeTab from "./MeTab";
import { NewVersionNotice, RefreshButton } from "./NewVersion";
import PractiseTab from "./PractiseTab";
import PuzzleIcon from "./PuzzleIcon";
import SolveTab from "./SolveTab";

const TAB_ICONS = {
  learn: LearnIcon,
  practise: PractiseIcon,
  solve: SolveIcon,
  me: MeIcon,
};

const TAB_CONTENTS = {
  learn: LearnTab,
  practise: PractiseTab,
  solve: SolveTab,
  me: MeTab,
};

const HomeScreen = ({ tabs, tab, onSelectTab, onOpenScreen, onOpenStep }) => {
  const TabContent = TAB_CONTENTS[tab];

  return (
    <StyledHome>
      <main key={tab}>
        <StyledHeading>
          <Typography variant="h5" component="h1" sx={{ fontWeight: 700 }}>
            {app.tabs[tab]}
          </Typography>
          <div>
            <RefreshButton />
            <LanguageButton />
            <AppearanceButton />
          </div>
        </StyledHeading>
        <TabContent onOpenScreen={onOpenScreen} onOpenStep={onOpenStep} />
      </main>
      <NewVersionNotice />
      <DriveNotice />
      <Paper component="nav" aria-label={app.mainMenu} elevation={4} square>
        <StyledBrand>
          <PuzzleIcon puzzle={3} />
          {app.name}
        </StyledBrand>
        <BottomNavigation
          showLabels
          value={tab}
          onChange={(_event, value) => {
            onSelectTab(value);
            window.scrollTo?.(0, 0);
          }}
        >
          {tabs.map((id) => {
            const Icon = TAB_ICONS[id];
            return (
              <BottomNavigationAction
                key={id}
                value={id}
                label={app.tabs[id]}
                icon={<Icon />}
                aria-current={id === tab ? "page" : undefined}
              />
            );
          })}
        </BottomNavigation>
      </Paper>
    </StyledHome>
  );
};

export default HomeScreen;
