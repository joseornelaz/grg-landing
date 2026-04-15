import { useState } from 'react';
import {
  AppBar, Toolbar, Box, Button, IconButton,
  Drawer, List, ListItemButton, ListItemText,
  Divider, useMediaQuery, Typography,
  Menu, MenuItem
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import Logo from '../../../assets/logo_grg.svg';

const navLinks = ['Escuelas', 'Comunidad Escolar', 'Aspirantes', 'Educación Continua', 'Contacto'];
const allLinks = ['Inicio', ...navLinks];

export default function Header() {
  const [active, setActive] = useState('Inicio');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  
  const isMobile = useMediaQuery('(max-width:1041px)'); // breakpoint exacto
  const isCompact = useMediaQuery('(max-width:1280px)'); // muestra pocos links

  // En pantallas compactas muestra solo los primeros links, el resto en "···"
  const visibleLinks = isCompact ? allLinks.slice(0, 5) : allLinks;
  const hiddenLinks  = isCompact ? allLinks.slice(3) : [];

  const handleNav = (link: string) => {
    setActive(link);
    setDrawerOpen(false);
    setAnchorEl(null);
  };

  const navBtnSx = (link: string) => ({
    color: active === link ? '#fff' : 'rgba(255,255,255,0.7)',
    textTransform: 'none' as const,
    fontSize: 14,
    px: 1.5,
    py: 0.6,
    minWidth: 'unset',
    whiteSpace: 'nowrap' as const,
    borderRadius: '999px',
    backgroundColor: active === link ? 'rgba(255,255,255,0.15)' : 'transparent',
    border: active === link ? '1px solid rgba(255,255,255,0.3)' : '1px solid transparent',
    '&:hover': { color: '#fff', backgroundColor: 'rgba(255,255,255,0.1)' },
  });

  return (
    <>
      <AppBar position="fixed" sx={{ backgroundColor: '#1a1a1a', boxShadow: 'none', opacity: 0.5 }}>
        <Toolbar sx={{ px: { xs: 2, md: 4 }, justifyContent: 'space-between' }}>

          {/* Logo */}
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Box component="img" src={Logo} alt="Universidad GRG" sx={{ height: 40 }} />
          </Box>

          {/* Desktop nav */}
          {!isMobile && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexGrow: 1, ml: 4 }}>

              {visibleLinks.map((link) => (
                <Button key={link} onClick={() => handleNav(link)} sx={navBtnSx(link)}>
                  {link}
                </Button>
              ))}

              {/* Botón ··· para links ocultos */}
              {hiddenLinks.length > 0 && (
                <>
                  <IconButton
                    onClick={(e) => setAnchorEl(e.currentTarget)}
                    sx={{
                      color: hiddenLinks.includes(active) ? '#fff' : 'rgba(255,255,255,0.7)',
                      backgroundColor: hiddenLinks.includes(active) ? 'rgba(255,255,255,0.15)' : 'transparent',
                      border: hiddenLinks.includes(active) ? '1px solid rgba(255,255,255,0.3)' : '1px solid transparent',
                      borderRadius: '999px',
                      px: 1.5,
                      py: 0.6,
                      '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' },
                    }}
                  >
                    <MoreHorizIcon sx={{ fontSize: 20, color: 'inherit' }} />
                  </IconButton>

                  <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={() => setAnchorEl(null)}
                    slotProps={{
                      paper: {
                        sx: {
                          backgroundColor: '#1a1a1a',
                          border: '1px solid rgba(255,255,255,0.1)',
                          mt: 1,
                        },
                      },
                    }}
                  >
                    {hiddenLinks.map((link) => (
                      <MenuItem
                        key={link}
                        onClick={() => handleNav(link)}
                        sx={{
                          color: active === link ? '#fff' : 'rgba(255,255,255,0.7)',
                          backgroundColor: active === link ? 'rgba(255,255,255,0.1)' : 'transparent',
                          fontSize: 14,
                          '&:hover': { backgroundColor: 'rgba(255,255,255,0.08)', color: '#fff' },
                        }}
                      >
                        {link}
                      </MenuItem>
                    ))}
                  </Menu>
                </>
              )}
            </Box>
          )}

          {/* Iniciar Sesión desktop */}
          {!isMobile && (
            <Button
              endIcon={<AccountCircleOutlinedIcon sx={{ fontSize: 18 }} />}
              sx={{
                color: 'rgba(255,255,255,0.8)',
                textTransform: 'none',
                fontSize: 14,
                whiteSpace: 'nowrap',
                '&:hover': { color: '#fff', backgroundColor: 'transparent' },
              }}
            >
              Iniciar Sesión
            </Button>
          )}

          {/* Hamburguesa móvil */}
          {isMobile && (
            <IconButton onClick={() => setDrawerOpen(true)} sx={{ color: '#fff' }}>
              <MenuIcon />
            </IconButton>
          )}

        </Toolbar>
      </AppBar>

      {/* Drawer móvil */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        slotProps={{
          paper: {
            sx: { width: 280, backgroundColor: '#1a1a1a', color: '#fff' },
          },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 2, py: 1.5 }}>
          <Box component="img" src={Logo} alt="Universidad GRG" sx={{ height: 36 }} />
          <IconButton onClick={() => setDrawerOpen(false)} sx={{ color: '#fff' }}>
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)' }} />

        <List sx={{ pt: 1 }}>
          {allLinks.map((link) => (
            <ListItemButton
              key={link}
              onClick={() => handleNav(link)}
              sx={{
                px: 3, py: 1.2, borderRadius: '8px', mx: 1, mb: 0.5,
                backgroundColor: active === link ? 'rgba(255,255,255,0.12)' : 'transparent',
                '&:hover': { backgroundColor: 'rgba(255,255,255,0.08)' },
              }}
            >
              <ListItemText
                primary={
                  <Typography sx={{
                    fontSize: 15,
                    color: active === link ? '#fff' : 'rgba(255,255,255,0.7)',
                    fontWeight: active === link ? 500 : 400,
                  }}>
                    {link}
                  </Typography>
                }
              />
            </ListItemButton>
          ))}
        </List>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mt: 1 }} />

        <Box sx={{ px: 3, py: 2 }}>
          <Button
            fullWidth
            endIcon={<AccountCircleOutlinedIcon />}
            sx={{
              color: 'rgba(255,255,255,0.8)',
              textTransform: 'none',
              fontSize: 14,
              justifyContent: 'flex-start',
              '&:hover': { color: '#fff', backgroundColor: 'transparent' },
            }}
          >
            Iniciar Sesión
          </Button>
        </Box>
      </Drawer>
    </>
  );
}