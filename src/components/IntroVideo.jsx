import "./IntroVideo.css";

function IntroVideo() {
  return (
    <section className="intro-video">
      <video src="/videos/intro-mustang-beige.mp4" autoPlay muted loop playsInline />
      <h1>PATINA</h1>
    </section>
  );
}

export default IntroVideo;