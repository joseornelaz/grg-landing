// CursosDestacados.tsx
import { useState } from 'react';
import {
  Box, Typography, Chip, Card, CardMedia,
  CardContent, Grid, Button,
  useTheme
} from '@mui/material';

import Curso1 from '../../../assets/home/cursos/curso1.jpg';
import Curso2 from '../../../assets/home/cursos/curso2.jpg';
import Curso3 from '../../../assets/home/cursos/curso3.jpg';
import LogoBg from '../../../assets/logo_background.png';
import { alpha } from '@mui/material/styles';
import Ecosistema from './Ecosistema';

interface Curso {
  imagen?: string;
  badge: string;
  badgeColor: 'pink' | 'yellow';
  inicio: string;
  titulo: string;
}

const tabs = ['Destacados', 'Nuestras Recomendaciones', 'Novedades'];

const cursos: Record<string, Curso[]> = {
  'Nuestras Recomendaciones': [
    {
      imagen: Curso1,  
      badge: 'Programa Ejecutivo',
      badgeColor: 'pink',
      inicio: 'Junio 2026',
      titulo: 'Diplomado en Comunicación Estratégica y Presentaciones de Negocios',
    },
    {
      imagen: Curso2,   
      badge: 'Programa Oficial',
      badgeColor: 'yellow',
      inicio: 'Junio 2026',
      titulo: 'Licenciatura en Administración de Restaurantes',
    },
    {
      imagen: Curso3, 
      badge: 'Programa Ejecutivo',
      badgeColor: 'pink',
      inicio: 'Octubre 2026',
      titulo: 'Diplomado en Actualización Gerencial 2 (AG2)',
    },
  ],
  Destacados: [],
  Novedades: [],
};

const CursosDestacados: React.FC = () => {
    const theme = useTheme();
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [activeTab, setActiveTab] = useState('Nuestras Recomendaciones');    
    const activeCursos = cursos[activeTab] ?? [];

    const DescripcionPrograma = (curso: Curso, index: number) => {
        const isHovered = hoveredIndex === index;

        const styles = {
            colorChip: isHovered ? theme.palette.primary.main 
                                 : alpha(theme.palette.primary.main, 0.5),
            colorInicio: isHovered ? '#FFFFFF' : theme.palette.primary.main,
            colorFecha: isHovered ? theme.palette.grey[200] : theme.palette.primary.dark,
            colorTitulo: isHovered ? '#FFFFFF' : theme.palette.primary.dark
        };

        return <Box
            sx={{display: 'flex', flexDirection: 'column', gap: 3, mt: 2}}
        >
            <Chip
                label={curso.badge}
                size="medium"
                sx={{ 
                    color: '#FFFFFF', 
                    backgroundColor: styles.colorChip, 
                    borderRadius: '999px', 
                    alignSelf: 'flex-start', 
                    width: '236px' 
                }}
            />
            
            <Typography variant='h4' sx={{ color: styles.colorInicio }}>
                <Box sx={{display: 'flex', gap: 1}} >Inicio:
                    <Typography variant='body1' sx={{ color: styles.colorFecha }}>{curso.inicio}</Typography>
                </Box>
            </Typography>
            <Typography variant='h4' sx={{ color: styles.colorTitulo }}>
                {curso.titulo}
            </Typography>
        </Box>
    }

  return (
    <Box 
        sx={{ 
            bgcolor: '#f9f9f7', 
            py: 8, 
            px: { xs: 3, md: 6 },
            position: 'relative',
            '&::before': {
                content: '""',
                position: 'absolute',
                inset: 0,
                backgroundImage: `url(${LogoBg})`,
                backgroundSize: 'auto',
                backgroundRepeat: 'repeat',
                zIndex: 0,
            },
            '& > *': {
                position: 'relative',
                zIndex: 1,   // ← el contenido queda encima del pattern
            },
        }}
    >
      {/* Header */}
      <Typography
        variant='h3'
        align="center"
        sx={{ color: `${theme.palette.primary.main}`, mb: 1 }}
      >
        Potenciando tu talento
      </Typography>
      <Typography
        variant="h1"
        align="center"
        sx={{ mb: 4 }}
      >
        Elige el camino que mejor se<br />adapte a tus metas profesionales
      </Typography>

      {/* Tabs */}
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mb: 4 }}>
        {tabs.map((tab) => (
          <Button
            key={tab}
            onClick={() => setActiveTab(tab)}
            sx={{
              borderRadius: '999px',
              px: 2.5,
              py: 0.8,
              fontSize: 14,
              textTransform: 'none',
              bgcolor: activeTab === tab ? '#1a1a1a' : 'transparent',
              color: activeTab === tab ? '#fff' : '#888',
              '&:hover': {
                bgcolor: `alpha(${theme.palette.primary.main}, 0.5)`,
                color: '#FFFFFF'
              },
            }}
          >
            {tab}
          </Button>
        ))}
      </Box>

      {/* Cards */}
      <Grid container spacing={3} sx={{ justifyContent: "center", maxWidth: 1286, mx: "auto" }}>
        {activeCursos.map((curso, i) => (
          <Grid size={{ xs:12, sm:6, md:4 }} key={i}>            
            <Card
                elevation={0}
                onMouseEnter={() => setHoveredIndex(i)}   // ← índice específico
                onMouseLeave={() => setHoveredIndex(null)}
                sx={{
                    backgroundColor: theme.palette.grey[200],
                    width: '400px',
                    height: '468px',
                    borderRadius: 2,
                    overflow: 'hidden',
                    cursor: 'pointer',
                    position: 'relative',
                    boxShadow: '0px 4px 40px 0px #00000014',
                    '&:hover .overlay': {
                        transform: 'translateY(0)',   // ← sube completamente al hacer hover
                    },
                    '&:hover .card-media': {
                        transform: 'scale(1.05)',
                    },
                }}
            >
                {/* Imagen */}
                <CardMedia
                    component="img"
                    height="220"
                    image={curso.imagen}
                    alt={curso.titulo}
                    className="card-media"
                    sx={{
                        objectFit: 'cover',
                        transition: 'transform 0.4s ease',
                    }}
                />

                <CardContent>
                    { DescripcionPrograma(curso, i) }
                </CardContent>

                
                {/* Panel overlay */}
                <Box
                    className="overlay"
                    sx={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: '80%',           // ← solo ocupa el 80% visible al hacer hover
                        bgcolor: 'rgba(20, 20, 20, 1)',
                        transform: 'translateY(100%)',  // ← empieza completamente oculto
                        transition: 'transform 0.35s ease',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        pl: 3,
                        pr: 3,
                        pt: 2,
                        pb: 3,
                    }}
                >
                    {/* Contenido superior agrupado */}
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                        { DescripcionPrograma(curso, i) }

                        {/* Institución */}
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mt: 1 }}>
                            <Box
                                component="img"
                                src={''}
                                sx={{ width: 100, height: 60, borderRadius: 1, objectFit: 'contain', bgcolor: '#fff', p: 0.5 }}
                            />
                            <Typography variant='h3' sx={{ color: '#fff' }}>
                                Imparte Universidad México Internacional
                            </Typography>
                        </Box>
                    </Box>

                    {/* Footer siempre abajo */}
                    <Box sx={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        borderTop: '0.5px solid rgba(255,255,255,0.15)',
                        pt: 2,
                    }}>
                        <Typography sx={{ fontSize: 13, color: '#fff', cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}>
                            Ver Detalles
                        </Typography>
                        <Typography sx={{ fontSize: 13, color: '#E8A020', fontWeight: 600, cursor: 'pointer', '&:hover': { color: '#ffb84d' } }}>
                            Comprar Curso
                        </Typography>
                    </Box>
                </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Box sx={{ pt: 20}}>
        <Ecosistema />
      </Box>
    </Box>
  );
};

export default CursosDestacados;