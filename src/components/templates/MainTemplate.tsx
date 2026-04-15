import Box from "@mui/material/Box"
import { Outlet } from "react-router-dom"
import Container from "@mui/material/Container"
import Navbar from "../molecules/Navbar/Navbar"
import Header from "../molecules/Header/Header"


// function WhatsAppFab() {
//     const { get } = useHomeConfig();
//     const wa = get('footer', 'whatsapp', {});
//     const numero = wa.numero || import.meta.env.VITE_WHATSAPP || '5539026308';
//     const mensaje = wa.mensaje || 'Hola buen día, quiero recibir más información sobre los programas académicos de Coppel Universidad Corporativa (CUC).';
//     const link = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;

//     return (
//         <Fab
//             color="success"
//             href={link}
//             target="_blank"
//             size="medium"
//             sx={{ color: '#FFFFFF', position: 'fixed', bottom: 72, right: 16 }}
//         >
//             <WhatsAppIcon sx={{ fontSize: '2.3rem' }} />
//         </Fab>
//     );
// }

export const MainTemplate: React.FC = () => {
    return (
        <>
            <Header />
            <main>
                <Outlet />
            </main>
        </>
        // <Box
        //     sx={{
        //         // bgcolor: "background.default",
        //         // minHeight: "100vh",
        //         // display: "flex",
        //         // flexDirection: "column",
        //         // pt: '137px'
        //     }}
        // >
        //     {/* <Header /> */}
        //         <Container sx={{ px: 3, flex: 1 }}>
        //             <Outlet />
        //         </Container>
        //     {/* <Footer />
        //     <WhatsAppFab />
        //     <ScrollToTopFab /> */}
        // </Box>
    )
}
