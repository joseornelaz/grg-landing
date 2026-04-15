import { useRef } from 'react';
import Box from "@mui/material/Box"
import { Swiper as SwiperType } from 'swiper';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';

import HomeVideo from '../../../assets/home/home.mp4';
import Home1 from '../../../assets/home/home1.jpg';
import Home2 from '../../../assets/home/home2.jpg';
import {LogoBlanco} from '../../../assets/svg';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './Hero.css';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { SlideMainContent } from '../../molecules/SlideMainContent/SlideMainContent';


interface Slide {
  eyebrow: string;
  titleParts: string; // [antes, destacado, después]
  video?: string;
  image?: string;
  delay: number;
  buttons: [{type: 'outlined' | 'contained', text: string, action: () => void, width?: number}];
  subtext?: string;
}

const slides: Slide[] = [
  {
    eyebrow: 'Universidad GRG',
    titleParts: `Desarrollamos <span style="color: #E8A020">líderes</span><br>para operar con<br>excelencia todos los días`,
    video: HomeVideo,
    delay: 8000,
    buttons: [
      {
        type: 'outlined',
        text: '¿QUIÉNES SOMOS?',
        action: () => {},
        width: 355
      },
      {
        type: 'contained',
        text: 'IMPULSA TU CARRERA AHORA',
        action: () => {},
        width: 399
      }
    ],
    subtext: 'Damos la bienvenida a la nueva Universidad GRG, una plataforma virtual de clase mundial diseñada para transformar el potencial de nuestra gente. No solo somos una institución; somos el motor de innovación y excelencia que impulsa el talento de Grupo Restaurantero Gigante hacia nuevos horizontes.'
  },
  {
    eyebrow: 'Educación Continua',
    titleParts: `Webinar "El uso de la IA en<br>el negocio restaurantero"`,
    image: Home1,
    delay: 4000,
    buttons: [
      {
        type: 'contained',
        text: 'REGISTRATE AQUÍ',
        action: () => {},
        width: 355
      }
    ]
  },
  {
    eyebrow: 'Comunidad Escolar',
    titleParts: `Graduación Diplomado en<br>inteligencia Artificial y<br>liderazgo y cultura digital`,
    image: Home2,
    delay: 4000,
    buttons: [
      {
        type: 'contained',
        text: 'AGREGAR A MI CALENDARIO',
        action: () => {},
        width: 375
      }
    ]
  },
];
export default function HeroCarousel() {
    const swiperRef = useRef<SwiperType | null>(null);

    const handleSlideChange = (swiper: SwiperType) => {
        const realIndex = swiper.realIndex; // usa realIndex por el loop
        const delay = slides[realIndex]?.delay ?? 4500;

        if (swiper.params.autoplay && typeof swiper.params.autoplay === 'object') {
        swiper.params.autoplay.delay = delay;
        }

        swiper.autoplay.stop();
        swiper.autoplay.start();
    };

  return (
    <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        autoplay={{ delay: slides[0].delay, disableOnInteraction: false }}
        navigation={{
              prevEl: '.btn-prev',
              nextEl: '.btn-next',
          }}
        pagination={{ clickable: true, el: '.swiper-pagination' }}
        loop
        style={{ height: '100vh' }}
        onSwiper={(swiper) => { swiperRef.current = swiper; }}
        onSlideChange={handleSlideChange}
    >
      {slides.map((slide, i) => (
        <SwiperSlide key={i}>
            <div style={{ position: 'relative', height: '100vh', display: 'flex', alignItems: 'center' }}>
            
            {slide.video ? (
                <video
                autoPlay
                muted
                loop
                playsInline
                style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    zIndex: 0,
                }}
                >
                <source src={slide.video} type="video/mp4" />
                </video>
            ) : (
                <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `url(${slide.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                zIndex: 0,
                }} />
            )}
            
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: 'rgba(0,0,0,0.55)',
                zIndex: 1,
            }} />

              <SlideMainContent {...slide} />

            </div>
        </SwiperSlide>
      ))}
      <div className="swiper-pagination" />
    </Swiper>
  );
}