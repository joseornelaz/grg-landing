import Box from "@mui/material/Box";

import Beer from '../../../assets/home/beer.png';
import Farolito from '../../../assets/home/farolito.png';
import Panda from '../../../assets/home/panda.png';
import Shake from '../../../assets/home/shake.png';
import Toks from '../../../assets/home/toks.png';

const Marcas: React.FC = () => {
    const images = [Toks, Beer, Panda, Shake, Farolito];

    return (
        <Box
            sx={{
                background: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between', // ← distribuye en todo el ancho
                width: '100%',                   // ← ocupa el ancho completo
                px: { xs: 3, md: 8 },            // ← padding lateral
                py: 3,
            }}
        >
            {images.map((image, index) => (
                <Box
                    key={index}
                    component="img"
                    src={image}
                    sx={{
                        height: { xs: '60px', md: '90px' },
                        width: 'auto',
                        objectFit: 'contain',
                        transition: 'transform 0.25s ease, filter 0.25s ease',
                        cursor: 'pointer',
                        '&:hover': {
                            transform: 'scale(1.12) translateY(-4px)',
                            filter: 'drop-shadow(0px 6px 12px rgba(0,0,0,0.15))',
                        },
                    }}
                />
            ))}
        </Box>
    );
};

export default Marcas;