import { StyledRealName } from "./Home.styles";

// What cubers call it, if it has a name. It is written like that in every language.
const RealName = ({ children }) =>
  children ? <StyledRealName dir="ltr">{children}</StyledRealName> : null;

export default RealName;
