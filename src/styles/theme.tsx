import { createTheme } from "@mui/material/styles";


declare module '@mui/material/styles' {
  interface Palette {
    blue300: Palette['primary'];
    cafe50: Palette['primary'];
    rojo50: Palette['primary'];
    rojo100: Palette['primary'];
    yellow50: Palette['primary'];
  }
  interface PaletteOptions {
    blue300?: PaletteOptions['primary'];
    cafe50?: PaletteOptions['primary'];
    rojo50?: PaletteOptions['primary'];
    rojo100?: PaletteOptions['primary'];
    yellow50?: PaletteOptions['primary'];
  }

  interface TypographyVariants {
    body3: React.CSSProperties;
  }

  interface TypographyVariantsOptions {
    body3?: React.CSSProperties;
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    body3: true;
    body4: true;
    body5: true;
  }
}

const theme = createTheme({
    breakpoints: {
        values: {
            xs: 0,
            sm: 600,
            md: 900,
            lg: 1366,  // ← laptops 1366px
            xl: 1512,  // ← diseño base Figma
        },
    },
    palette: {
        background: {
            default: '#FFFFFF',
            paper: '#F9FAFB',
        },
        primary: {
            main: "#B8203A",
            dark: "#2A2B2A",
            light: "#726D68",
            contrastText: "#FFFFFF"
        },
        secondary: {
            main: "#FCC306",
            dark: "#001821",
            contrastText: "#FFFFFF"
        },
        grey: {
            200: "#f7f7f7",
            400: "#e8e8e8",
            600: "#c8c8c8",
            800: "#616160"
        },
        success: {
            300: "#FFB240",
            400: "#238D6A",
            500: "#1F7B5C"
        },
        blue300: {
            main: "#005A9B",
            contrastText: "#FFFFFF",
        },
        cafe50: {
            main: "#B8B6B3",
            contrastText: "#2A2B2A",
        },
        rojo50: {
            main: "#FFF5F7",
            contrastText: "#2A2B2A",
        },
        rojo100: {
            main: "#B8203A",
            contrastText: "#FFFFFF",
        },
        yellow50: {
            main: "#FDE182",
            contrastText: "#2A2B2A",
        },
    },
    typography: {
    htmlFontSize: 16,
    
    h1: {      
      fontWeight: 500,           // medium
      fontSize: '3.125rem',      // 50px
      lineHeight: 1.2,           // 60/50 = 1.2
      '@media (max-width:1536px)': {
        fontSize: '2.875rem',    // 46px
        lineHeight: 1.217,       // 56/46
      },
      '@media (max-width:1366px)': {
        fontSize: '2.625rem',    // 42px
        lineHeight: 1.238,       // 52/42
      },
      '@media (max-width:1200px)': {
        fontSize: '2.375rem',    // 38px
        lineHeight: 1.263,       // 48/38
      },
      '@media (max-width:900px)': {
        fontSize: '2.125rem',    // 34px
        lineHeight: 1.294,       // 44/34
      },
      '@media (max-width:600px)': {
        fontSize: '1.875rem',    // 30px
        lineHeight: 1.333,       // 40/30
      },
    },
    h2: {      
      fontWeight: 600,
      fontSize: '2.25rem',     // 36px
      lineHeight: 1.222,       // 44/36
      '@media (max-width:1536px)': {
        fontSize: '2.125rem',  // 34px
        lineHeight: 1.235,
      },
      '@media (max-width:1366px)': {
        fontSize: '1.875rem',  // 30px
        lineHeight: 1.267,
      },
      '@media (max-width:1200px)': {
        fontSize: '1.75rem',   // 28px
        lineHeight: 1.286,
      },
      '@media (max-width:900px)': {
        fontSize: '1.5rem',    // 24px
        lineHeight: 1.333,
      },
      '@media (max-width:600px)': {
        fontSize: '1.375rem',  // 22px
        lineHeight: 1.364,
      },
    },
    h3: {      
      fontWeight: 600,
      fontSize: '1.75rem',     // 28px
      lineHeight: 1.286,       // 36/28
      '@media (max-width:1536px)': {
        fontSize: '1.625rem',  // 26px
        lineHeight: 1.308,
      },
      '@media (max-width:1366px)': {
        fontSize: '1.5rem',    // 24px
        lineHeight: 1.333,
      },
      '@media (max-width:1200px)': {
        fontSize: '1.375rem',  // 22px
        lineHeight: 1.364,
      },
      '@media (max-width:900px)': {
        fontSize: '1.25rem',   // 20px
        lineHeight: 1.4,
      },
      '@media (max-width:600px)': {
        fontSize: '1.125rem',  // 18px
        lineHeight: 1.444,
      },
    },
    h4: {      
      fontWeight: 600,
      fontSize: '1.25rem',     // 20px
      lineHeight: 1.4,         // 28/20
      '@media (max-width:1366px)': {
        fontSize: '1.125rem',  // 18px
        lineHeight: 1.444,
      },
      '@media (max-width:1200px)': {
        fontSize: '1.0625rem', // 17px
        lineHeight: 1.471,
      },
      '@media (max-width:900px)': {
        fontSize: '1rem',      // 16px
        lineHeight: 1.5,
      },
      '@media (max-width:600px)': {
        fontSize: '0.9375rem', // 15px
        lineHeight: 1.533,
      },
    },
    h5: {
      
      fontWeight: 700,
      fontSize: '1.25rem',     // 20px
      lineHeight: 1.4,         // 28/20
      '@media (max-width:1366px)': {
        fontSize: '1.125rem',  // 18px
        lineHeight: 1.444,
      },
      '@media (max-width:1200px)': {
        fontSize: '1.0625rem', // 17px
        lineHeight: 1.471,
      },
      '@media (max-width:900px)': {
        fontSize: '1rem',      // 16px
        lineHeight: 1.5,
      },
      '@media (max-width:600px)': {
        fontSize: '0.9375rem', // 15px
        lineHeight: 1.533,
      },
    },
    body1: {
      fontWeight: 300,
      fontSize: '1.25rem',       // 20px
      lineHeight: 1.4,           // 28/20
      '@media (max-width:1366px)': {
        fontSize: '1.125rem',    // 18px
        lineHeight: 1.333,
      },
      '@media (max-width:1200px)': {
        fontSize: '1.0625rem',   // 17px
        lineHeight: 1.412,
      },
      '@media (max-width:900px)': {
        fontSize: '1rem',        // 16px
        lineHeight: 1.5,
      },
      '@media (max-width:600px)': {
        fontSize: '0.9375rem',   // 15px
        lineHeight: 1.533,
      },
    },
    // body1: {
    //   fontWeight: 300,
    //   fontSize: '0.875rem',    // 14px
    //   lineHeight: 1.429,       // Ajustado para mejor legibilidad
    //   '@media (max-width:1366px)': {
    //     fontSize: '0.8125rem', // 13px
    //     lineHeight: 1.462,
    //   },
    //   '@media (max-width:1200px)': {
    //     fontSize: '0.8125rem', // 13px
    //     lineHeight: 1.462,
    //   },
    //   '@media (max-width:900px)': {
    //     fontSize: '0.875rem',  // 14px
    //     lineHeight: 1.5,
    //   },
    //   '@media (max-width:600px)': {
    //     fontSize: '0.875rem',  // 14px (mantener legibilidad)
    //     lineHeight: 1.5,
    //   },
    // },
    body2: {
      fontWeight: 400,
      fontSize: '1rem',        // 16px
      lineHeight: 1.5,         // 24/16
      '@media (max-width:1366px)': {
        fontSize: '0.9375rem', // 15px
        lineHeight: 1.533,
      },
      '@media (max-width:1200px)': {
        fontSize: '0.9375rem', // 15px
        lineHeight: 1.533,
      },
      '@media (max-width:900px)': {
        fontSize: '0.875rem',  // 14px
        lineHeight: 1.571,
      },
      '@media (max-width:600px)': {
        fontSize: '0.875rem',  // 14px
        lineHeight: 1.571,
      },
    },
    body3: {
      fontWeight: 400,
      fontSize: '1.125rem',    // 18px
      lineHeight: 1.333,       // 24/18
      '@media (max-width:1366px)': {
        fontSize: '1.0625rem', // 17px
        lineHeight: 1.412,
      },
      '@media (max-width:1200px)': {
        fontSize: '1rem',      // 16px
        lineHeight: 1.5,
      },
      '@media (max-width:900px)': {
        fontSize: '0.9375rem', // 15px
        lineHeight: 1.533,
      },
      '@media (max-width:600px)': {
        fontSize: '0.875rem',  // 14px
        lineHeight: 1.571,
      },
    } as any, // Para evitar el error de TypeScript con body3
    subtitle1: {
      fontWeight: 500,
      fontSize: '1rem',        // 16px
      lineHeight: 1.5,         // 24/16
      '@media (max-width:1366px)': {
        fontSize: '0.9375rem', // 15px
        lineHeight: 1.533,
      },
      '@media (max-width:1200px)': {
        fontSize: '0.9375rem', // 15px
        lineHeight: 1.533,
      },
      '@media (max-width:900px)': {
        fontSize: '0.875rem',  // 14px
        lineHeight: 1.571,
      },
      '@media (max-width:600px)': {
        fontSize: '0.875rem',  // 14px
        lineHeight: 1.571,
      },
    },
  },
    components: {
      MuiCssBaseline: {
        styleOverrides: `
            *, *::before, *::after { box-sizing: border-box; }
            html, body, #root {
                margin: 0;
                padding: 0;
                height: 100%;
                width: 100%;
                overflow-x: hidden;
            }
        `,
      },
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            height: '74px',
            borderRadius: '4px',
            fontSize: 22,
            color: '#fff',
            paddingTop: '12px',
            paddingRight: '40px',
            paddingBottom: '12px',
            paddingLeft: '40px',
            width: 'fit-content',
          },
        },
      },
    },
});

export default theme;