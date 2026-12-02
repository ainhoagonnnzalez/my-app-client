import { useEffect, useRef } from "react";
import "./ScrollVideo.css";

function ScrollVideo() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      const video = videoRef.current;
      if (!section || !video || !video.duration) return;

      // Cuánto hemos avanzado dentro de la sección, de 0 a 1
      const scrolled = window.scrollY - section.offsetTop;
      const total = section.offsetHeight - window.innerHeight;
      const progress = Math.min(Math.max(scrolled / total, 0), 1);

      // El scroll elige el segundo del vídeo
      video.currentTime = progress * video.duration;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className="scroll-video">
      <div className="scroll-video-fijo">
        <h1>PATINA</h1>
        <video ref={videoRef} src="/videos/intro.mp4" muted playsInline preload="auto" />
        <p className="texto-suave">Baja para empezar</p>
      </div>
    </section>
  );
}

export default ScrollVideo;