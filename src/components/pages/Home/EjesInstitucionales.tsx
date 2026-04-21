// EjesInstitucionales.tsx
import { Box, Typography, Button } from '@mui/material';
import { useTheme } from '@mui/material/styles';

import BgImage from '../../../assets/home/bg_eje.png';
import Eje1 from '../../../assets/home/eje1.png';
import Eje2 from '../../../assets/home/eje2.png';
import Eje3 from '../../../assets/home/eje3.png';
import Eje4 from '../../../assets/home/eje4.png';

const ejes = [
  { 
    numero: '1', 
    imagen: Eje1,
    descripcion: 'Impulsar un nuevo modelo de liderazgo en el Grupo que nos permita adaptarnos continuamente a nuevos contextos y entornos.'
  },
  { 
    numero: '2', 
    imagen: Eje2,
    descripcion: 'Desarrollar las competencias técnicas y humanas que exige la operación de excelencia en cada una de nuestras marcas.'
  },
  { 
    numero: '3', 
    imagen: Eje3,
    descripcion: 'Construir una cultura de aprendizaje continuo que detone el potencial de nuestra gente en todos los niveles.'
  },
  { 
    numero: '4', 
    imagen: Eje4,
    descripcion: 'Impulsar un nuevo modelo de liderazgo en el Grupo que nos permita adaptarnos continuamente a nuevos contextos y entornos.'
  },
];

const EjesInstitucionales: React.FC = () => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: 8,
        px: { xs: 3, md: 6 },
        // SIN overflow hidden aquí
      }}
    >
      {/* Fondo imagen */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${BgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          zIndex: 0,
        }}
      />

      {/* Overlay oscuro */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.65)',
          zIndex: 1,
        }}
      />

      {/* Contenido */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          maxWidth: 1512,
          textAlign: 'center',
          // SIN overflow hidden aquí
        }}
      >
        {/* Header */}
        <Typography
          variant="h3"
          sx={{ color: theme.palette.secondary?.main ?? '#E8A020', mb: 1 }}
        >
          Fundamentos de nuestra visión educativa
        </Typography>
        <Typography variant="h1" sx={{ color: '#FFFFFF', mb: 6 }}>
          Ejes Institucionales de la Universidad GRG
        </Typography>

        {/* Ejes */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: { xs: 2, sm: 3, md: 5 },
            mb: 6,
            flexWrap: 'nowrap',
            width: '100%',
            px: { xs: 2, md: 6 },
            // SIN overflow hidden aquí
          }}
        >
          {ejes.map((eje) => (
            <Box
  key={eje.numero}
  sx={{
    position: 'relative',
    flex: '1 1 0',
    minWidth: 0,
    height: { xs: 120, sm: 150, md: 185 },
    '&:hover .eje-numero': {
      transform: 'translateX(-15%)',   // ← se mueve a la izquierda
    },
    '&:hover .eje-overlay': {
      opacity: 1,
      width: '95%',
      left: '-15%',
    },
    '&:hover .eje-img': {
      filter: 'brightness(0.35)',
      width: '95%',
      left: '-15%',
    },
  }}
>
              {/* Número */}
              <Typography
  className="eje-numero"   // ← agrega clase
  sx={{
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    fontSize: { xs: '90px', sm: '160px', md: '243px' },
    fontWeight: 700,
    lineHeight: 1,
    color: 'transparent',
    WebkitTextStroke: '3px',
    WebkitTextStrokeColor: 'rgba(255,255,255,0.3)',
    userSelect: 'none',
    pointerEvents: 'none',
    zIndex: 1,
    transition: 'transform 0.4s ease',   // ← agrega transición
  }}
>
  {eje.numero}
</Typography>

{/* Imagen */}
<Box
  component="img"
  className="eje-img"
  src={eje.imagen}
  alt={`Eje ${eje.numero}`}
  sx={{
    position: 'absolute',
    top: 0,
    left: '29%',          // ← posición base (deja el número visible)
    width: '80%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '4px',
    transition: 'filter 0.4s ease, width 0.4s ease, left 0.4s ease',
    zIndex: 2,
  }}
/>

              {/* Overlay descripción */}
              <Box
  className="eje-overlay"
  sx={{
    position: 'absolute',
    top: 0,
    left: '20%',          // ← igual que la imagen
    width: '80%',
    height: '100%',
    borderRadius: '4px',
    zIndex: 3,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    p: { xs: 1, md: 2 },
    opacity: 0,
    transition: 'opacity 0.35s ease, width 0.4s ease, left 0.4s ease',
  }}
>
                <Typography
                  sx={{
                    color: '#FFFFFF',
                    fontSize: { xs: 10, sm: 11, md: 13 },
                    lineHeight: 1.5,
                    textAlign: 'center',
                  }}
                >
                  {eje.descripcion}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>

        {/* Texto inferior */}
        <Typography variant="body1" sx={{ color: '#FFFFFF', mb: 4 }}>
          Regístrate y obtén acceso a toda nuestra oferta académica
        </Typography>

        {/* Botones */}
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 3, flexWrap: 'wrap' }}>
          <Button
            variant="contained"
            sx={{
              bgcolor: theme.palette.primary.main,
              color: '#FFFFFF',
              px: 5,
              py: 1.5,
              fontSize: 15,
              fontWeight: 600,
              borderRadius: 1,
              textTransform: 'uppercase',
              '&:hover': { bgcolor: theme.palette.primary.dark },
            }}
          >
            Contáctanos
          </Button>
          <Button
            variant="outlined"
            sx={{
              borderColor: '#FFFFFF',
              color: '#FFFFFF',
              px: 5,
              py: 1.5,
              fontSize: 15,
              fontWeight: 600,
              borderRadius: 1,
              textTransform: 'uppercase',
              '&:hover': {
                borderColor: '#FFFFFF',
                bgcolor: 'rgba(255,255,255,0.1)',
              },
            }}
          >
            ¡Regístrate aquí!
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default EjesInstitucionales;