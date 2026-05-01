import { useEffect, useRef } from "react";

const Services = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 },
    );

    const items = sectionRef.current?.querySelectorAll(".stagger-item");
    items?.forEach((item, index) => {
      item.style.animationDelay = `${index * 0.15}s`;
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="py-20 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 fade-in">
          <span className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-3 block">
            Collection
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-extralight text-gray-900 mb-3 tracking-wide">
            Nos Services
          </h2>
          <p className="text-gray-400 text-xs tracking-wider">
            L'excellence au service de votre réussite
          </p>
        </div>

        {/* Asymmetric Grid - Large featured + smaller items */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-4">
          {/* Featured Large Item */}
          <div className="md:col-span-7 stagger-item">
            <div className="group relative overflow-hidden cursor-pointer light-reflection">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src="/images/image-7.jpeg"
                  alt="Cours Particuliers"
                  className="w-full h-full object-cover slow-zoom"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-700">
                <span className="text-white/60 text-[10px] tracking-[0.3em] uppercase block mb-2">
                  Premium
                </span>
                <h3 className="font-heading text-2xl text-white font-extralight tracking-wide mb-2">
                  Cours Particuliers
                </h3>
                <p className="text-white/70 text-xs leading-relaxed max-w-sm">
                  Séances individuelles avec nos professeurs experts pour un
                  accompagnement sur mesure
                </p>
              </div>
              {/* Shimmer overlay */}
              <div className="absolute inset-0 shimmer pointer-events-none" />
            </div>
          </div>

          {/* Two smaller items stacked */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="stagger-item flex-1">
              <div className="group relative overflow-hidden cursor-pointer light-reflection h-full">
                <div className="aspect-[3/2] md:aspect-auto md:h-full overflow-hidden">
                  <img
                    src="/images/image-8.jpeg"
                    alt="Stages de Groupe"
                    className="w-full h-full object-cover slow-zoom"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-700">
                  <span className="text-white/60 text-[10px] tracking-[0.3em] uppercase block mb-2">
                    Collectif
                  </span>
                  <h3 className="font-heading text-xl text-white font-extralight tracking-wide">
                    Stages de Groupe
                  </h3>
                </div>
                <div className="absolute inset-0 shimmer pointer-events-none" />
              </div>
            </div>
            <div className="stagger-item flex-1">
              <div className="group relative overflow-hidden cursor-pointer light-reflection h-full">
                <div className="aspect-[3/2] md:aspect-auto md:h-full overflow-hidden">
                  <img
                    src="/images/image-9.jpeg"
                    alt="Examens Blancs"
                    className="w-full h-full object-cover slow-zoom"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-700">
                  <span className="text-white/60 text-[10px] tracking-[0.3em] uppercase block mb-2">
                    Préparation
                  </span>
                  <h3 className="font-heading text-xl text-white font-extralight tracking-wide">
                    Examens Blancs
                  </h3>
                </div>
                <div className="absolute inset-0 shimmer pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* Second Row - Three equal items */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {["Méthodologie", "Planning", "Suivi"].map((item, index) => (
            <div key={item} className="stagger-item">
              <div className="group relative overflow-hidden cursor-pointer light-reflection">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={`/images/image-${index + 10}.jpeg`}
                    alt={item}
                    className="w-full h-full object-cover slow-zoom"
                  />
                </div>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-700" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                  <span className="text-white/60 text-[10px] tracking-[0.3em] uppercase mb-3">
                    {["Essentiel", "Sur Mesure", "Continu"][index]}
                  </span>
                  <h3 className="font-heading text-xl text-white font-extralight tracking-wide mb-3">
                    {item}
                  </h3>
                  <div className="w-8 h-[1px] bg-white/40 group-hover:w-16 transition-all duration-700" />
                </div>
                <div className="absolute inset-0 shimmer pointer-events-none" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 stagger-item">
          <a
            href="#contact"
            className="inline-block border border-gray-900 text-gray-900 px-12 py-4 text-[10px] tracking-[0.3em] uppercase hover:bg-gray-900 hover:text-white transition-all duration-500"
          >
            Découvrir
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
