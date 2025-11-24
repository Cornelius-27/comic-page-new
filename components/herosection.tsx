"use client"
import Carousel from 'react-bootstrap/Carousel';

interface Slide {
    title: string;
    subtitle: string;
    imageUrl: string;
}

const HeroSection = () => {
    const slides: Slide[] = [
        {
            title: "New Image comic",
            subtitle: "A New Era Begins: Image Comics’ Next Iconic Storyline Is Here.",
            imageUrl: "/images/banner_01.JPG",
        },
        {
            title: "Heroes, Villains, and Timeless Arcs",
            subtitle: "From classic arcs to modern hits, we carry all the iconic Marvel and DC comics.",
            imageUrl: "/images/banner_02.JPG",
        },
        {
            title: "Fast Updates, Always Fresh Titles",
            subtitle: "From Marvel’s epic tales to DC’s legendary sagas, everything is available here—complete, updated, and always new.",
            imageUrl: "/images/banner_03.jpg",
        },
    ]

    return (
        <Carousel fade interval={4000} data-bs-theme="dark">
            {slides.map((slide, index) => (
                <Carousel.Item key={index}>
                    <div 
                        style={{
                            backgroundImage:`url(${slide.imageUrl})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            height: "60vh",
                        }}>
                    </div>
                    {/* Perubahan ada di bagian Carousel.Caption ini */}
                    <Carousel.Caption>
                        <h1 
                            className="display-4 fw-bold text-white" 
                            style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.6)" }}
                        >
                            {slide.title}
                        </h1>
                        <p 
                            className="lead text-white" 
                            style={{ textShadow: "1px 1px 3px rgba(0,0,0,0.6)" }}
                        >
                            {slide.subtitle}
                        </p>
                    </Carousel.Caption>
                </Carousel.Item>
            )
            )}
        </Carousel>
    )
}

export default HeroSection;