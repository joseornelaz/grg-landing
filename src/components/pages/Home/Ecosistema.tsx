import { Box, Typography, Grid, Button, useTheme } from '@mui/material';
import { TituloSection } from '../../molecules/TituloSection/TituloSection';

import MujerSonriente from '../../../assets/home/mujer_sonriente_logo.png';

const Ecosistema: React.FC = () => {
    const theme = useTheme();

    return(
        <Grid container spacing={2}>
            <Grid 
                size={{ md:6, sm: 12 }}
                sx={{ 
                    display: 'flex', 
                    justifyContent: 'center'
                }}
            >
                <Box
                    sx={{ 
                        display: 'flex', 
                        flexDirection: 'column', 
                        justifyContent: 'center',
                        gap: '40px',
                        pt: 3,
                        pb: 3,
                        maxWidth: '700px'
                    }}
                >
                    <TituloSection 
                        titulo='Creamos la universidad GRG'
                        subtitulo='Un ecosistema de aprendizaje diseñado para tu evolución constante'
                        textAlign='left'
                    />
                    
                    <Typography>
                        Marcamos un hito en la formación profesional con el lanzamiento de la Universidad GRG, una nueva Universidad Corporativa Virtual orientada a desarrollar el talento con programas de clase mundial. Este ecosistema integral combina programas oficiales con educación ejecutiva, técnica y tecnológica de última generación, ofreciendo una oferta vanguardista siempre disponible para potenciar tu crecimiento profesional o el de tu organización.
                    </Typography>
                    <Typography variant="h3" sx={{ fontSize: '1.5rem'}}>
                        ¡Regístrate para recibir tu guía de programas personalizada!
                    </Typography>
                    <Box sx={{display: 'flex', gap: 3}}>
                        <Button 
                            sx={{
                                borderColor: theme.palette.primary.main,
                                backgroundColor: theme.palette.primary.main,
                                '&:hover': {
                                    color: theme.palette.secondary.dark,
                                    backgroundColor: theme.palette.secondary.main,
                                    borderColor: theme.palette.secondary.main,
                                },
                            }}
                        >¡REGÍSTRATE AHORA!</Button>
                        <Button 
                            sx={{
                                borderColor: theme.palette.primary.dark,
                                backgroundColor: theme.palette.primary.dark,
                                '&:hover': {
                                    color: theme.palette.secondary.dark,
                                    backgroundColor: theme.palette.secondary.main,
                                    borderColor: theme.palette.secondary.main,
                                },
                            }}
                        >CONTACTO</Button>
                    </Box>
                </Box>
            </Grid>
            <Grid size={{ md:6, sm: 12 }}>
                <Box
                    sx={{ display: 'flex', justifyContent: 'center'}}
                >
                    <Box
                        component="img"
                        src={MujerSonriente}
                    />
                </Box>
            </Grid>    
        </Grid>
    );
} 

export default Ecosistema;