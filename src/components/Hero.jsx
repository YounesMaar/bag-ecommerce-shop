const Hero = () => {
  return (
    <section
      id="home"
      className="relative h-screen flex items-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/image-2.jpeg"
          alt="Étudiants préparant le bac"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="max-w-xl">
          <p className="text-white/80 text-sm font-medium mb-4 tracking-wide">
            Préparation Bac 2026
          </p>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Votre Réussite au <span className="text-white">Baccalauréat</span>{" "}
            Commence Ici
          </h1>
          <a
            href="#contact"
            className="inline-block bg-white text-gray-900 px-8 py-4 text-sm font-medium tracking-wide hover:bg-gray-100 transition-colors duration-300"
          >
            SHOP NOW
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
