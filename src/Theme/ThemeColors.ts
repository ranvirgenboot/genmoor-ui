export const brandTheme = {
  gradient: "linear-gradient(90.27deg, #28D47E 0.23%, #26C98E 0.24%, #1DA1CA 99.77%)",
  gradientStops: {
    start: "#28D47E",
    middle: "#26C98E",
    end: "#1DA1CA",
  },
  accent: "#1DA1CA",
  neutral: "#FFFFFF",
};

export const primary = {
  100: "#EAFBF4",
  200: "#C4F2DF",
  300: "#9EE9CB",
  400: "#6FDDB3",
  500: brandTheme.gradientStops.start,
  main: brandTheme.gradientStops.middle,
  light: "#EAFBF4",
  dark: brandTheme.gradientStops.end,
  alt: brandTheme.gradientStops.end,
  bg: brandTheme.gradientStops.end,
  red: "#FF6B93",
  purple: "#A798FF",
  yellow: "#FF9777",
  gradient: brandTheme.gradient,
};
export const secondary = {
  100: "#F9F9F9",
  200: "#ECEFF5",
  300: "#E5EAF2",
  // outline or border
  400: "#94A4C4",
  // text muted
  500: "#1d2438",
  // main text
  // main: "#1d2438",
  main: "#FFFFFF",
  // main text
  light: "#F9F9F9",
  dark: "#000",
  red: "#FF6B93",
  purple: "#A798FF",
  yellow: "#FF9777",
};
export const error = {
  main: "#FD396D",
};
export const success = {
  // main: "#2CC5BD",
  main: "#62cb47",
};
export const warning = {
  main: "#FFE91F",
  dark: "#FFD600",
};
export const info = {
  main: "#A798FF",
};
export const text = {
  primary: secondary[500],
  secondary: secondary[400],
  disabled: secondary[300],
};

export const greyShades = {
  100: "#f0f0f0",
  200: "#f2f2f2",
  300: "#d5d5d5",
  400: "#9f9d9d",
};
