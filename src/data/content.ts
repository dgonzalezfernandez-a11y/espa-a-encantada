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
        en: "The cosmopolitan capital of Spain���s Catalonia region, is known for its art and architecture.",
        es: "La capital cosmopolita de la región de Cataluña en España, es conocida por su arte y arquitectura.",
      },
      image: "https://images.unsplash.com/photo-1523531294919-427425db6e5a?q=80&w=2070&auto=format&fit=crop",
      details: {
        eat: {
          title: { en: "Eat", es: "Comer" },
          items: [
            {
              name: { en: "Tickets Bar", es: "Tickets Bar" },
              description: { en: "A world-renowned tapas bar by Albert Adrià, offering a creative and theatrical dining experience.", es: "Un bar de tapas de fama mundial de Albert Adrià, que ofrece una experiencia gastronómica creativa y teatral." },
              image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1887&auto=format&fit=crop",
            },
            {
              name: { en: "Can Paixano (La Xampanyeria)", es: "Can Paixano (La Xampanyeria)" },
              description: { en: "A bustling, old-school spot famous for its cheap, delicious cava and hearty sausage sandwiches.", es: "Un lugar bullicioso y de la vieja escuela famoso por su cava barato y delicioso y sus contundentes bocadillos de salchicha." },
              image: "https://images.unsplash.com/photo-1565895405137-3ca0cc5093c2?q=80&w=1964&auto=format&fit=crop",
            },
          ],
        },
        drink: {
          title: { en: "Drink", es: "Beber" },
          items: [
            {
              name: { en: "Paradiso", es: "Paradiso" },
              description: { en: "A hidden 'pastrami bar' that's actually one of the world's best cocktail bars, with a stunning interior.", es: "Un 'bar de pastrami' escondido que en realidad es uno de los mejores bares de cócteles del mundo, con un interior impresionante." },
              image: "https://images.unsplash.com/photo-1514362545857-3bc7dca07d86?q=80&w=1887&auto=format&fit=crop",
            },
          ],
        },
        visit: {
          title: { en: "Visit", es: "Visitar" },
          items: [
            {
              name: { en: "Sagrada Família", es: "Sagrada Família" },
              description: { en: "Gaudí's unfinished masterpiece, a breathtaking basilica that has been under construction since 1882.", es: "La obra maestra inacabada de Gaudí, una basílica impresionante que ha estado en construcción desde 1882." },
              image: "https://images.unsplash.com/photo-1583763951282-4217d18a207a?q=80&w=1887&auto=format&fit=crop",
            },
          ],
        },
        tours: {
          title: { en: "Tours", es: "Tours" },
          items: [
            {
              name: { en: "Gothic Quarter Walking Tour", es: "Tour a Pie por el Barrio Gótico" },
              description: { en: "Explore the labyrinthine streets of Barcelona's oldest neighborhood, filled with history and charm.", es: "Explora las laberínticas calles del barrio más antiguo de Barcelona, lleno de historia y encanto." },
              image: "https://images.unsplash.com/photo-1604581101913-37044a14a8a2?q=80&w=1887&auto=format&fit=crop",
            },
          ],
        },
      },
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
      details: {
        eat: {
          title: { en: "Eat", es: "Comer" },
          items: [
            {
              name: { en: "Mercado de San Miguel", es: "Mercado de San Miguel" },
              description: { en: "A historic market with gourmet tapas, wine bars, and a vibrant atmosphere near Plaza Mayor.", es: "Un mercado histórico con tapas gourmet, bares de vinos y un ambiente vibrante cerca de la Plaza Mayor." },
              image: "https://images.unsplash.com/photo-1559948274-53f752c5063d?q=80&w=1887&auto=format&fit=crop",
            },
          ],
        },
        drink: {
          title: { en: "Drink", es: "Beber" },
          items: [
            {
              name: { en: "Salmon Guru", es: "Salmon Guru" },
              description: { en: "An eclectic and creative cocktail bar with unique presentations and a quirky, comic-book-inspired decor.", es: "Un bar de cócteles ecléctico y creativo con presentaciones únicas y una decoración peculiar inspirada en los cómics." },
              image: "https://images.unsplash.com/photo-1551024709-8f23eda2c5a5?q=80&w=1887&auto=format&fit=crop",
            },
          ],
        },
        visit: {
          title: { en: "Visit", es: "Visitar" },
          items: [
            {
              name: { en: "Prado Museum", es: "Museo del Prado" },
              description: { en: "One of the world's greatest art museums, featuring masterpieces by Goya, Velázquez, and El Greco.", es: "Uno de los museos de arte más grandes del mundo, con obras maestras de Goya, Velázquez y El Greco." },
              image: "https://images.unsplash.com/photo-1591300127249-173c3aa4b658?q=80&w=1974&auto=format&fit=crop",
            },
          ],
        },
        tours: {
          title: { en: "Tours", es: "Tours" },
          items: [
            {
              name: { en: "Royal Palace Tour", es: "Tour del Palacio Real" },
              description: { en: "Discover the opulent rooms and stunning architecture of the official residence of the Spanish Royal Family.", es: "Descubre las opulentas salas y la impresionante arquitectura de la residencia oficial de la Familia Real Española." },
              image: "https://images.unsplash.com/photo-1596480219359-61c03147b1c4?q=80&w=1887&auto=format&fit=crop",
            },
          ],
        },
      },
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
      details: {
        eat: {
          title: { en: "Eat", es: "Comer" },
          items: [
            {
              name: { en: "El Rinconcillo", es: "El Rinconcillo" },
              description: { en: "Seville's oldest tapas bar, founded in 1670, serving traditional Andalusian dishes in a historic setting.", es: "El bar de tapas más antiguo de Sevilla, fundado en 1670, que sirve platos tradicionales andaluces en un entorno histórico." },
              image: "https://images.unsplash.com/photo-1525362081639-5004cbb56593?q=80&w=1887&auto=format&fit=crop",
            },
          ],
        },
        drink: {
          title: { en: "Drink", es: "Beber" },
          items: [
            {
              name: { en: "La Carbonería", es: "La Carbonería" },
              description: { en: "A legendary, rustic bar offering free, authentic flamenco shows every night with affordable drinks.", es: "Un bar legendario y rústico que ofrece espectáculos de flamenco auténticos y gratuitos todas las noches con bebidas asequibles." },
              image: "https://images.unsplash.com/photo-1598813822002-0f0785856127?q=80&w=1887&auto=format&fit=crop",
            },
          ],
        },
        visit: {
          title: { en: "Visit", es: "Visitar" },
          items: [
            {
              name: { en: "Plaza de España", es: "Plaza de España" },
              description: { en: "A magnificent architectural complex built for the 1929 Ibero-American Exposition, with canals and bridges.", es: "Un magnífico complejo arquitectónico construido para la Exposición Iberoamericana de 1929, con canales y puentes." },
              image: "https://images.unsplash.com/photo-1541443010231-95d341a52c89?q=80&w=1932&auto=format&fit=crop",
            },
          ],
        },
        tours: {
          title: { en: "Tours", es: "Tours" },
          items: [
            {
              name: { en: "Alcázar Guided Tour", es: "Visita Guiada al Alcázar" },
              description: { en: "Explore the stunning Mudéjar architecture and lush gardens of this royal palace, a UNESCO World Heritage site.", es: "Explora la impresionante arquitectura mudéjar y los exuberantes jardines de este palacio real, declarado Patrimonio de la Humanidad por la UNESCO." },
              image: "https://images.unsplash.com/photo-1622822279732-a2027d6d2562?q=80&w=1887&auto=format&fit=crop",
            },
          ],
        },
      },
    },
    {
      id: "valencia",
      name: { en: "Valencia", es: "Valencia" },
      description: {
        en: "The port city of Valencia lies on Spain’s southeastern coast, where the Turia River meets the Mediterranean Sea.",
        es: "La ciudad portuaria de Valencia se encuentra en la costa sureste de España, donde el río Turia se encuentra con el mar Mediterráneo.",
      },
      image: "https://images.unsplash.com/photo-1549342902-e88741160b13?q=80&w=2070&auto=format&fit=crop",
      details: {
        eat: {
          title: { en: "Eat", es: "Comer" },
          items: [
            {
              name: { en: "Central Market", es: "Mercado Central" },
              description: { en: "One of Europe's oldest markets, a treasure trove of fresh produce, seafood, and traditional Valencian products.", es: "Uno de los mercados más antiguos de Europa, un tesoro de productos frescos, mariscos y productos tradicionales valencianos." },
              image: "https://images.unsplash.com/photo-1588971934999-3c134a8e4a3e?q=80&w=1974&auto=format&fit=crop",
            },
          ],
        },
        drink: {
          title: { en: "Drink", es: "Beber" },
          items: [
            {
              name: { en: "Horchatería Santa Catalina", es: "Horchatería Santa Catalina" },
              description: { en: "A historic spot to try the traditional 'horchata de chufa', a refreshing drink made from tiger nuts.", es: "Un lugar histórico para probar la tradicional 'horchata de chufa', una bebida refrescante hecha de chufas." },
              image: "https://images.unsplash.com/photo-1625937326432-271382900b4a?q=80&w=1887&auto=format&fit=crop",
            },
          ],
        },
        visit: {
          title: { en: "Visit", es: "Visitar" },
          items: [
            {
              name: { en: "City of Arts and Sciences", es: "Ciudad de las Artes y las Ciencias" },
              description: { en: "A stunning futuristic complex of museums, cinemas, and theaters designed by Santiago Calatrava.", es: "Un impresionante complejo futurista de museos, cines y teatros diseñado por Santiago Calatrava." },
              image: "https://images.unsplash.com/photo-1534423861384-15595f1c55d5?q=80&w=2070&auto=format&fit=crop",
            },
          ],
        },
        tours: {
          title: { en: "Tours", es: "Tours" },
          items: [
            {
              name: { en: "Old Town Bike Tour", es: "Tour en Bici por el Casco Antiguo" },
              description: { en: "Discover Valencia's historic center, including the Cathedral and the Silk Exchange, on a guided bike tour.", es: "Descubre el centro histórico de Valencia, incluyendo la Catedral y la Lonja de la Seda, en un tour guiado en bicicleta." },
              image: "https://images.unsplash.com/photo-1593814681462-e6224a7a2267?q=80&w=1887&auto=format&fit=crop",
            },
          ],
        },
      },
    },
    {
      id: "granada",
      name: { en: "Granada", es: "Granada" },
      description: {
        en: "A city in southern Spain’s Andalusia region, in the foothills of the Sierra Nevada mountains.",
        es: "Una ciudad en la región de Andalucía, en el sur de España, en las estribaciones de las montañas de Sierra Nevada.",
      },
      image: "https://images.unsplash.com/photo-1583953427723-01c3913c4f83?q=80&w=2070&auto=format&fit=crop",
      details: {
        eat: {
          title: { en: "Eat", es: "Comer" },
          items: [
            {
              name: { en: "Bodegas Castañeda", es: "Bodegas Castañeda" },
              description: { en: "A classic, bustling tapas bar known for its generous free tapas with every drink and its traditional atmosphere.", es: "Un bar de tapas clásico y bullicioso conocido por sus generosas tapas gratis con cada bebida y su ambiente tradicional." },
              image: "https://images.unsplash.com/photo-1541542919328-65551f4a1b03?q=80&w=1887&auto=format&fit=crop",
            },
          ],
        },
        drink: {
          title: { en: "Drink", es: "Beber" },
          items: [
            {
              name: { en: "Mirador de San Nicolás", es: "Mirador de San Nicolás" },
              description: { en: "Enjoy a drink at a nearby bar and watch the sunset over the Alhambra from this iconic viewpoint.", es: "Disfruta de una copa en un bar cercano y contempla la puesta de sol sobre la Alhambra desde este icónico mirador." },
              image: "https://images.unsplash.com/photo-1579282240050-824710355a1f?q=80&w=1974&auto=format&fit=crop",
            },
          ],
        },
        visit: {
          title: { en: "Visit", es: "Visitar" },
          items: [
            {
              name: { en: "Alhambra Palace", es: "Palacio de la Alhambra" },
              description: { en: "A breathtaking palace and fortress complex of the Moorish rulers, a masterpiece of Islamic architecture.", es: "Un impresionante complejo de palacio y fortaleza de los gobernantes moros, una obra maestra de la arquitectura islámica." },
              image: "https://images.unsplash.com/photo-1566240344534-46f2a4bab6a2?q=80&w=1964&auto=format&fit=crop",
            },
          ],
        },
        tours: {
          title: { en: "Tours", es: "Tours" },
          items: [
            {
              name: { en: "Albaicín & Sacromonte Tour", es: "Tour por el Albaicín y Sacromonte" },
              description: { en: "Wander through the ancient Arab quarter and the traditional gypsy caves, discovering Granada's soul.", es: "Pasea por el antiguo barrio árabe y las tradicionales cuevas gitanas, descubriendo el alma de Granada." },
              image: "https://images.unsplash.com/photo-1622376349348-50b55fe79549?q=80&w=1887&auto=format&fit=crop",
            },
          ],
        },
      },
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