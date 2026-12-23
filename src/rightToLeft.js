// For languages that are written from right to left. This turns all the styles
// around. What must stay from left to right, like moves, has its own direction.
import createCache from "@emotion/cache";
import rtlPlugin from "@mui/stylis-plugin-rtl";
import { prefixer } from "stylis";

export const rightToLeftStyles = createCache({
  key: "rtl",
  stylisPlugins: [prefixer, rtlPlugin],
});
