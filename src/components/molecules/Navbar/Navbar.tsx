import React, { useState } from 'react';
import {
  AppBar, Toolbar, Container, Box, Button, IconButton,
  Drawer, List, ListItem, ListItemButton, Typography,
  useScrollTrigger, Slide,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import LoginIcon from '@mui/icons-material/Login';

const NAV_LINKS = [
  { label: 'Inicio', href: '#' },
  { label: 'Escuelas', href: '#escuelas' },
  { label: 'Comunidad Escolar', href: '#comunidad' },
  { label: 'Aspirantes', href: '#aspirantes' },
  { label: 'Educación Continua', href: '#educacion' },
  { label: 'Contacto', href: '#contacto' },
];

function HideOnScroll({ children }: { children: React.ReactElement }) {
  const trigger = useScrollTrigger();
  return <Slide appear={false} direction="down" in={!trigger}>{children}</Slide>;
}

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const trigger = useScrollTrigger({ disableHysteresis: true, threshold: 60 });

  return (
    <>
      <HideOnScroll>
        <AppBar position="fixed" sx={{
          backgroundColor: trigger ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(12px)',
          borderBottom: trigger ? '1px solid rgba(0,0,0,0.08)' : '1px solid transparent',
          transition: 'all 0.3s ease',
        }}>
          <Container maxWidth={false}>
            <Toolbar disableGutters sx={{ minHeight: { xs: 56, md: 64, lg: 60, xl: 68 }, gap: { xs: 1, md: 2 } }}>
              {/* Logo */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mr: { md: 4 } }}>
                <Box sx={{
                  width: { xs: 36, lg: 32, xl: 40 }, height: { xs: 36, lg: 32, xl: 40 },
                  bgcolor: 'primary.main', borderRadius: '6px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <Typography sx={{
                    color: '#fff', fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 800,
                    fontSize: { xs: '0.85rem', lg: '0.75rem', xl: '0.9rem' }, letterSpacing: '-0.02em',
                  }}>GRG</Typography>
                </Box>
                <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                  <Typography variant="overline" sx={{ color: 'text.secondary', fontSize: { lg: '0.6rem', xl: '0.7rem' }, lineHeight: 1, display: 'block' }}>
                    Universidad
                  </Typography>
                  <Typography sx={{
                    fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 800,
                    fontSize: { xs: '1rem', lg: '0.9rem', xl: '1.1rem' },
                    color: 'primary.main', letterSpacing: '0.02em', lineHeight: 1,
                  }}>GRG</Typography>
                </Box>
              </Box>

              {/* Desktop nav */}
              <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: { md: 0.5, lg: 0.25, xl: 0.5 }, flex: 1, justifyContent: 'center' }}>
                {NAV_LINKS.map((link) => (
                  <Button key={link.label} href={link.href} sx={{
                    color: link.label === 'Inicio' ? 'primary.main' : 'text.primary',
                    fontWeight: link.label === 'Inicio' ? 700 : 500,
                    fontSize: { md: '0.8rem', lg: '0.72rem', xl: '0.85rem' },
                    px: { md: 1.5, lg: 1, xl: 1.5 }, py: 0.5,
                    textTransform: 'none', letterSpacing: 0,
                    borderRadius: link.label === 'Inicio' ? '20px' : 1,
                    backgroundColor: link.label === 'Inicio' ? 'rgba(200,16,46,0.08)' : 'transparent',
                    '&:hover': { backgroundColor: 'rgba(200,16,46,0.06)', color: 'primary.main' },
                  }}>
                    {link.label}
                  </Button>
                ))}
              </Box>

              {/* Login CTA */}
              <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1, ml: 'auto' }}>
                <Button variant="outlined" color="primary" startIcon={<LoginIcon sx={{ fontSize: { lg: '0.9rem', xl: '1rem' } }} />} sx={{
                  borderRadius: '20px', fontSize: { md: '0.78rem', lg: '0.7rem', xl: '0.82rem' },
                  px: { md: 2, lg: 1.5, xl: 2 }, py: { lg: 0.5, xl: 0.75 },
                  textTransform: 'none', fontWeight: 600, letterSpacing: 0,
                }}>
                  Iniciar Sesión
                </Button>
              </Box>

              {/* Mobile hamburger */}
              <Box sx={{ display: { md: 'none' }, ml: 'auto' }}>
                <IconButton onClick={() => setDrawerOpen(true)} sx={{ color: 'text.primary' }}>
                  <MenuIcon />
                </IconButton>
              </Box>
            </Toolbar>
          </Container>
        </AppBar>
      </HideOnScroll>

      {/* Mobile Drawer */}
      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}
        slotProps={{ paper: { sx: { width: 280, pt: 2 } } }}>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', px: 2, pb: 2 }}>
          <IconButton onClick={() => setDrawerOpen(false)}><CloseIcon /></IconButton>
        </Box>
        <List>
          {NAV_LINKS.map((link) => (
            <ListItem key={link.label} disablePadding>
              <ListItemButton href={link.href} onClick={() => setDrawerOpen(false)} sx={{ px: 3, py: 1.5, '&:hover': { bgcolor: 'rgba(200,16,46,0.06)' } }}>
                <Typography sx={{
                  fontWeight: link.label === 'Inicio' ? 700 : 500,
                  color: link.label === 'Inicio' ? 'primary.main' : 'text.primary',
                }}>
                  {link.label}
                </Typography>
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <Box sx={{ p: 3, mt: 2 }}>
          <Button variant="contained" color="primary" fullWidth startIcon={<LoginIcon />}>
            Iniciar Sesión
          </Button>
        </Box>
      </Drawer>
    </>
  );
}
