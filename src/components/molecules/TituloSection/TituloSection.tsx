import { Box, useTheme } from '@mui/material';
import Typography from '@mui/material/Typography';

type TituloSectionProps = {
    titulo: string;
    subtitulo: string;
    textAlign?: string;
}

export const TituloSection: React.FC<TituloSectionProps> = ({titulo, subtitulo, textAlign = 'center'}) => {
    const theme = useTheme();

    return(
        <Box sx={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
            <Typography
                variant='h3'
                sx={{ color: `${theme.palette.primary.main}`, textAlign: textAlign }}
            >
                {titulo}
            </Typography>
            <Typography
                variant="h1"
                sx={{ textAlign: textAlign }}
                dangerouslySetInnerHTML={{ __html: subtitulo }}
            />
        </Box>
    )
}