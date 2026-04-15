import { ButtonBase, useTheme } from "@mui/material";
import Box from "@mui/material/Box";
import { LogoBlanco, PlayCircle } from "../../../assets/svg";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { useEffect, useState } from "react";

interface Slide {
  eyebrow: string;
  titleParts: string;
  video?: string;
  image?: string;
  delay: number;
  buttons: [{type: 'outlined' | 'contained', text: string, action: () => void, width?: number }];
  subtext?: string;
}

export const SlideMainContent: React.FC<Slide> = (props) => {
    const theme = useTheme();
    const [showLogo, setShowLogo] = useState(true);
    const [isHovered, setIsHovered] = useState(false);

    const hasSubtext = Boolean(props.subtext && props.subtext.trim() !== "");

    const descripcionRenderizada = (isHovered && hasSubtext) 
      ? props.titleParts.replace("<br>", " ") 
      : props.titleParts;

    const Logo = () => (
      <Box 
        sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}
      >
          {  showLogo && <LogoBlanco /> }
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
        
            <Typography variant="h2" sx={{ color: '#fff' }}>
              Universidad
            </Typography>
            <Typography variant="h2" sx={{ color: `${theme.palette.primary.main}` }}>
              GRG
            </Typography>
          </Box>
      </Box>
    );

    const Descripciones = (subtext?: string) => (
      <>
        <Typography
          variant={hasSubtext && isHovered ? "h2": "h1"}
          sx={{
            color: '#fff',
            // fontSize: { xs: '2rem', md: '3.2rem', lg: '3.8rem' },
            fontWeight: 700,
            lineHeight: 1.15,
            transition: 'margin 0.4s ease-in-out',
            mb: 4,
          }}
          dangerouslySetInnerHTML={{ __html: descripcionRenderizada }}
        />
        {hasSubtext && (
          <Box
            sx={{
              overflow: 'hidden',
              maxHeight: isHovered ? '250px' : '0px', 
              opacity: isHovered ? 1 : 0,
              transform: isHovered ? 'translateY(0)' : 'translateY(10px)',
              transition: 'max-height 0.6s ease-in-out, opacity 0.4s ease-in, transform 0.4s ease-out',
            }}
          >
            <Typography
              variant="body1"
              sx={{
                color: '#FFFFFF',
                fontSize: '1.1rem',
                lineHeight: 1.6,
                mb: 4,
                maxWidth: '90%'
              }}
              dangerouslySetInnerHTML={{ __html: subtext! }}
            />
          </Box>
        )}
      </>
    );

    const ButtonSection = () => (
      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        {
          props.buttons.map((item, index) => {
            const isOutlined = item.type === 'outlined';
            const width = item.width ?? 'auto';

            return (
              <Button
                key={index}
                variant={isOutlined ? "outlined" : "contained"}
                endIcon={isOutlined ? <PlayCircle /> : null}
                onClick={item.action}
                sx={{
                  textTransform: 'none',
                  fontSize: 22,
                  px: 3,
                  py: 1.2,
                  borderRadius: '4px',
                  width,
                  height: '74px',
                  ...(isOutlined ? {
                    color: '#fff',
                    borderColor: '#fff',
                    '&:hover': {
                      color: theme.palette.secondary.dark,
                      backgroundColor: theme.palette.secondary.main,
                      borderColor: theme.palette.secondary.dark,
                      '& .MuiButton-endIcon svg path': {
                        stroke: `${theme.palette.secondary.dark} !important`,
                      },
                    },
                  } : {
                    backgroundColor: theme.palette.primary.main,
                    color: '#fff',
                    fontWeight: 600,
                    boxShadow: 'none',
                    '&:hover': {
                      color: theme.palette.secondary.dark,
                      backgroundColor: theme.palette.secondary.main,
                      boxShadow: 'none',
                    },
                  }),
                }}
              >
                {item.text}
              </Button>
            );
          })
        }
      </Box>
    )


    const hoverText = (isHovered: boolean) => {
      if(!hasSubtext) return;
      setIsHovered(isHovered);
      setShowLogo(!isHovered);
    }

    return <Box
      sx={{
        position: 'relative',
        zIndex: 2,
        px: { xs: 3, md: 8 },
        maxWidth: { xs: '100%', md: '60%' },
      }}
    >
      { Logo() }
      <Box
        onMouseEnter={() => hoverText(true)}
        onMouseLeave={() => hoverText(false)}
      >
        { Descripciones(props.subtext) }
      </Box>
      <Box
        sx={{pt: 2}}
      >
          { ButtonSection() }
      </Box>
      
    </Box>
}

