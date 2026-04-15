
export type ThemeMode = "light" | "dark";
declare module "@mui/material/styles" {
  interface Palette {
    status: {
      danger: string;
    };
  }
}

const themeConfig = (mode: ThemeMode) => {
    return {
        palette: {
            mode,
            status: {
                danger: '#000'
            }
        }
        
    }
};
export default themeConfig;
