import { useEffect, useRef } from "react";

const Testimonials = () => {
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

  const testimonials = [
    {
      name: "Yassine El Amrani",
      role: "Bac Sciences Math - 2025",
      content:
        "Grâce à BacShop, j'ai pu obtenir mon bac avec mention Très Bien. Les professeurs sont excellents et le suivi est vraiment personnalisé.",
      image: "/images/image-7.jpeg",
    },
    {
      name: "Fatima Zahra Benali",
      role: "Bac Sciences Expérimentales - 2025",
      content:
        "Les stages intensifs pendant les vacances m'ont vraiment aidée à combler mes lacunes. L'ambiance est motivante et les profs sont très patients.",
      image: "/images/image-8.jpeg",
    },
    {
      name: "Mohamed Amine Tazi",
      role: "Bac Lettres - 2024",
      content:
        "J'ai amélioré ma moyenne de 4 points en seulement 3 mois. La méthodologie enseignée est claire et efficace.",
      image: "/images/image-9.jpeg",
    },
    {
      name: "Sara Idrissi",
      role: "Bac Sciences Math - 2024",
      content:
        "Le programme personnalisé m'a permis de me concentrer sur mes points faibles. Les examens blancs m'ont bien préparée pour le jour J.",
      image: "/images/image-10.jpeg",
    },
    {
      name: "Hamza El Fassi",
      role: "Bac Sciences Physiques - 2025",
      content:
        "Un accompagnement de qualité du début à la fin. Les professeurs sont disponibles et toujours prêts à aider.",
      image: "/images/image-11.jpeg",
    },
    {
      name: "Amina Berrada",
      role: "Bac Sciences Expérimentales - 2024",
      content:
        "Je n'aurais pas pu réussir sans l'aide de BacShop. Le suivi continu et les conseils méthodologiques ont fait toute la différence.",
      image: "/images/image-12.jpeg",
    },
  ];

  return (
    <section id="testimonials" className="bg-white py-20" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 fade-in">
          <span className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-3 block">
            Témoignages
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-extralight text-gray-900 mb-3 tracking-wide">
            Ce Que Disent Nos Élèves
          </h2>
          <div className="w-16 h-[1px] bg-gray-200 mx-auto" />
        </div>

        {/* Asymmetric Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Large featured testimonial */}
          <div className="md:col-span-6 stagger-item">
            <div className="group relative overflow-hidden cursor-pointer light-reflection h-full">
              <div className="aspect-[4/5] md:aspect-auto md:h-full overflow-hidden">
                <img
                  src={testimonials[0].image}
                  alt={testimonials[0].name}
                  className="w-full h-full object-cover slow-zoom"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <svg
                  className="w-8 h-8 text-white/30 mb-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-white/90 text-sm leading-relaxed mb-6 font-light italic">
                  "{testimonials[0].content}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/30">
                    <img
                      src={testimonials[0].image}
                      alt={testimonials[0].name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-white text-sm font-light tracking-wide">
                      {testimonials[0].name}
                    </p>
                    <p className="text-white/50 text-[10px] tracking-[0.2em] uppercase">
                      {testimonials[0].role}
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 shimmer pointer-events-none" />
            </div>
          </div>

          {/* Right side - stacked testimonials */}
          <div className="md:col-span-6 flex flex-col gap-4">
            {testimonials.slice(1, 3).map((testimonial, index) => (
              <div key={index} className="stagger-item flex-1">
                <div className="group relative overflow-hidden cursor-pointer light-reflection h-full">
                  <div className="aspect-[16/9] md:aspect-auto md:h-full overflow-hidden">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover slow-zoom"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <svg
                      className="w-6 h-6 text-white/30 mb-3"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                    <p className="text-white/90 text-xs leading-relaxed mb-4 font-light italic">
                      "{testimonial.content}"
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden border border-white/30">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="text-white text-xs font-light tracking-wide">
                          {testimonial.name}
                        </p>
                        <p className="text-white/50 text-[10px] tracking-[0.2em] uppercase">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="absolute inset-0 shimmer pointer-events-none" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom row - three smaller testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          {testimonials.slice(3).map((testimonial, index) => (
            <div key={index} className="stagger-item">
              <div className="group relative overflow-hidden cursor-pointer light-reflection">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover slow-zoom"
                  />
                </div>
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-700" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                  <svg
                    className="w-6 h-6 text-white/40 mb-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                  <p className="text-white/80 text-xs leading-relaxed mb-4 font-light italic line-clamp-3">
                    "{testimonial.content}"
                  </p>
                  <div className="w-8 h-[1px] bg-white/40 group-hover:w-16 transition-all duration-700 mb-4" />
                  <p className="text-white text-xs font-light tracking-wide">
                    {testimonial.name}
                  </p>
                  <p className="text-white/50 text-[10px] tracking-[0.2em] uppercase mt-1">
                    {testimonial.role}
                  </p>
                </div>
                <div className="absolute inset-0 shimmer pointer-events-none" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
