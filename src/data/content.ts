export const content = {
  header: {
    title: {
      en: "España Encantada",
      es: "España Encantada",
    },
  },
  home: {
    hero: {
      title: {
        en: "Discover the Magic of Spain",
        es: "Descubre la Magia de España",
      },
      subtitle: {
        en: "An enchanting, illustrative guide to the top tourist cities in Spain, showcasing the best places to eat, drink, and visit.",
        es: "Una encantadora guía ilustrada de las principales ciudades turísticas de España, que muestra los mejores lugares para comer, beber y visitar.",
      },
      cta: {
        en: "Explore Cities",
        es: "Explorar Ciudades",
      },
    },
    cities_section: {
      title: {
        en: "Top Destinations",
        es: "Destinos Principales",
      },
    },
  },
  cities: [
    {
      id: "barcelona",
      name: {
        en: "Barcelona",
        es: "Barcelona",
      },
      description: {
        en: "The cosmopolitan capital of Spain’s Catalonia region, is known for its art and architecture.",
        es: "La capital cosmopolita de la región de Cataluña en España, es conocida por su arte y arquitectura.",
      },
      image: "https://images.unsplash.com/photo-1523531294919-427425db6e5a?q=80&w=2070&auto=format&fit=crop",
    },
    {
      id: "madrid",
      name: {
        en: "Madrid",
        es: "Madrid",
      },
      description: {
        en: "Spain's central capital, a city of elegant boulevards and expansive, manicured parks.",
        es: "La capital central de España, una ciudad de elegantes bulevares y extensos y cuidados parques.",
      },
      image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?q=80&w=2070&auto=format&fit=crop",
    },
    {
      id: "seville",
      name: {
        en: "Seville",
        es: "Sevilla",
      },
      description: {
        en: "The capital of southern Spain’s Andalusia region, famous for flamenco dancing.",
        es: "La capital de la región de Andalucía, en el sur de España, famosa por el baile flamenco.",
      },
      image: "https://images.unsplash.com/photo-1564048019147-134b29850a5a?q=80&w=2070&auto=format&fit=crop",
    },
  ],
  footer: {
    credits: {
      en: "Built with ❤️ at Cloudflare",
      es: "Hecho con ❤️ en Cloudflare",
    },
  },
};
export type Language = "en" | "es";