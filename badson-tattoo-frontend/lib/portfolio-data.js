// Portfolio estático — cuando conectes Sanity, estos datos vienen del CMS
export const PORTFOLIO_ITEMS = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&q=80&w=800',
    category: 'Realismo',
    title: 'Manga Floral',
    featured: true,
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&q=80&w=800',
    category: 'Blackwork',
    title: 'Guerrero Oriental',
    featured: true,
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1562962230-16e4623d36e6?auto=format&fit=crop&q=80&w=800',
    category: 'Realismo',
    title: 'Floral Detallado',
    featured: true,
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1590246130793-2e1f5cd801c6?auto=format&fit=crop&q=80&w=800',
    category: 'Blackwork',
    title: 'Diseño Oscuro',
    featured: false,
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1560707303-4e9803d1c527?auto=format&fit=crop&q=80&w=800',
    category: 'Japonés',
    title: 'Arte Nipón',
    featured: true,
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1596699298319-7d0571b78280?auto=format&fit=crop&q=80&w=800',
    category: 'Realismo',
    title: 'Retrato Épico',
    featured: true,
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&q=80&w=800&crop=entropy',
    category: 'Manga Completa',
    title: 'Full Sleeve',
    featured: false,
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&q=80&w=800&crop=faces',
    category: 'Retratos',
    title: 'Retrato B&G',
    featured: false,
  },
  {
    id: 9,
    src: 'https://images.unsplash.com/photo-1562962230-16e4623d36e6?auto=format&fit=crop&q=80&w=800&crop=top',
    category: 'Letras',
    title: 'Caligrafía',
    featured: false,
  },
];

export const CATEGORIES = ['Todos', 'Realismo', 'Blackwork', 'Retratos', 'Manga Completa', 'Japonés', 'Letras'];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Carlos M.',
    text: 'La línea es perfecta. Badson tiene una mano increíblemente ligera y un detalle en el realismo que no había visto en ningún otro artista.',
    stars: 5,
    style: 'Realismo',
  },
  {
    id: 2,
    name: 'Ana R.',
    text: 'El estudio es super limpio y profesional. El diseño quedó mejor de lo que imaginé. 100% recomendado para mangas completas.',
    stars: 5,
    style: 'Manga Completa',
  },
  {
    id: 3,
    name: 'Juan D.',
    text: 'Me hice un retrato y la similitud es impresionante. Badson captura cada detalle. Sin duda el mejor tatuador que he visitado.',
    stars: 5,
    style: 'Retratos',
  },
];
