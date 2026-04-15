import Box from "@mui/material/Box";
import HeroCarousel from "./Hero";

const Home: React.FC = () => {
    return(
        // <Box 
        //     component="section" 
        //     sx={{
        //         position: 'relative', minHeight: { xs: '100svh', md: '100vh' },
        //         display: 'flex', flexDirection: 'column', justifyContent: 'center',
        //         overflow: 'hidden', 
        //         // bgcolor: '#0D0D0D',
        //     }}
        // >
        //     <h1>Home Page</h1>
        // </Box>
        <Box
            sx={{
                position: 'relative', minHeight: { xs: '100svh', md: '100vh' },
                bgcolor: '#0D0D0D'
            }}
        >
            <HeroCarousel />
        </Box>
    );
}

export default Home;