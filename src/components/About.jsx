import { useEffect, useRef } from "react";

const About = () => {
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
    <section id="about" className="bg-white" ref={sectionRef}>
      {/* Full Width Hero Image */}
      <div className="relative overflow-hidden">
        <div className="aspect-[16/9] md:aspect-[21/9] overflow-hidden">
          <img
            src="/images/image-13.jpeg"
            alt="Notre équipe"
            className="w-full h-full object-cover slow-zoom"
          />
        </div>
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4 fade-in">
            <span className="text-[10px] tracking-[0.4em] uppercase mb-6 block text-white/70">
              Notre Histoire
            </span>
            <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl font-extralight mb-6 tracking-wide">
              L'Art de la Réussite
            </h2>
            <div className="w-16 h-[1px] bg-white/50 mx-auto mb-6" />
            <p className="text-white/80 max-w-lg mx-auto text-xs leading-loose tracking-wide">
              Depuis plus de 10 ans, nous accompagnons les lycéens dans leur
              préparation au baccalauréat avec des méthodes pédagogiques
              innovantes et un savoir-faire unique.
            </p>
          </div>
        </div>
      </div>

      {/* Asymmetric Grid Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Large left image */}
          <div className="md:col-span-5 stagger-item">
            <div className="group relative overflow-hidden cursor-pointer light-reflection">
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src="/images/image-14.jpeg"
                  alt="Professeurs certifiés"
                  className="w-full h-full object-cover slow-zoom"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-700">
                <span className="text-white/60 text-[10px] tracking-[0.3em] uppercase block mb-2">
                  Excellence
                </span>
                <h3 className="font-heading text-2xl text-white font-extralight tracking-wide mb-3">
                  Professeurs Certifiés
                </h3>
                <p className="text-white/70 text-xs leading-relaxed">
                  Des enseignants d'exception avec des années d'expérience dans
                  l'accompagnement des élèves.
                </p>
              </div>
              <div className="absolute inset-0 shimmer pointer-events-none" />
            </div>
          </div>

          {/* Right content area */}
          <div className="md:col-span-7 flex flex-col justify-center px-4 md:px-12 stagger-item">
            <span className="text-[10px] tracking-[0.4em] uppercase text-gray-400 mb-4">
              Notre Philosophie
            </span>
            <h3 className="font-heading text-2xl md:text-3xl font-extralight text-gray-900 mb-6 tracking-wide">
              Chaque élève mérite l'excellence
            </h3>
            <div className="w-12 h-[1px] bg-gray-300 mb-6" />
            <p className="text-gray-500 text-xs leading-loose tracking-wide mb-8">
              Nous croyons que chaque élève possède un potentiel unique. Notre
              approche personnalisée permet de révéler ce potentiel et
              d'atteindre l'excellence académique.
            </p>

            {/* Feature list */}
            <div className="space-y-6">
              {[
                {
                  title: "Méthode Prouvée",
                  desc: "98% de taux de réussite depuis 5 ans",
                },
                {
                  title: "Suivi Personnalisé",
                  desc: "Programme adapté à chaque profil",
                },
                {
                  title: "Support 7j/7",
                  desc: "Accompagnement continu et disponible",
                },
              ].map((feature, index) => (
                <div
                  key={index}
                  className="group flex gap-4 items-start border-reveal pb-4"
                >
                  <div className="flex-shrink-0 w-8 h-8 border border-gray-200 flex items-center justify-center group-hover:border-gray-900 transition-colors duration-500">
                    <svg
                      className="w-3 h-3 text-gray-400 group-hover:text-gray-900 transition-colors duration-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-heading text-sm font-light text-gray-900 mb-1 tracking-wide">
                      {feature.title}
                    </h4>
                    <p className="text-gray-400 text-xs tracking-wide">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Second Row - Two images */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div className="stagger-item">
            <div className="group relative overflow-hidden cursor-pointer light-reflection">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/images/image-11.jpeg"
                  alt="Méthode prouvée"
                  className="w-full h-full object-cover slow-zoom"
                />
              </div>
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-700" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                <span className="text-white/60 text-[10px] tracking-[0.3em] uppercase mb-3">
                  Résultats
                </span>
                <h3 className="font-heading text-xl text-white font-extralight tracking-wide mb-3">
                  Méthode Prouvée
                </h3>
                <div className="w-8 h-[1px] bg-white/40 group-hover:w-16 transition-all duration-700" />
              </div>
              <div className="absolute inset-0 shimmer pointer-events-none" />
            </div>
          </div>
          <div className="stagger-item">
            <div className="group relative overflow-hidden cursor-pointer light-reflection">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/images/image-12.jpeg"
                  alt="Accompagnement"
                  className="w-full h-full object-cover slow-zoom"
                />
              </div>
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-700" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                <span className="text-white/60 text-[10px] tracking-[0.3em] uppercase mb-3">
                  Dévouement
                </span>
                <h3 className="font-heading text-xl text-white font-extralight tracking-wide mb-3">
                  Accompagnement Dédié
                </h3>
                <div className="w-8 h-[1px] bg-white/40 group-hover:w-16 transition-all duration-700" />
              </div>
              <div className="absolute inset-0 shimmer pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-16 border-t border-gray-100">
          {[
            { value: "10+", label: "Ans d'Expérience" },
            { value: "98%", label: "Taux de Réussite" },
            { value: "500+", label: "Élèves Accompagnés" },
            { value: "7j/7", label: "Support Disponible" },
          ].map((stat, index) => (
            <div key={index} className="text-center stagger-item group">
              <p className="font-heading text-3xl md:text-4xl font-extralight text-gray-900 mb-3 group-hover:text-gray-600 transition-colors duration-500">
                {stat.value}
              </p>
              <p className="text-gray-400 text-[10px] tracking-[0.3em] uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
