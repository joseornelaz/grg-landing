import Box from "@mui/material/Box";
import HeroCarousel from "./Hero";
import Marcas from "./Marcas";
import CursosDestacados from "./CursosDestacados";

const Home: React.FC = () => {
    return(
        <Box
            sx={{
                position: 'relative',
                bgcolor: '#0D0D0D'
            }}
        >
            <HeroCarousel />
            <Marcas />
            <CursosDestacados />
        </Box>
    );
}

export default Home;