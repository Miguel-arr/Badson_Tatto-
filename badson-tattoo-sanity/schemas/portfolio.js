export const portfolio = {
  name:  'portfolio',
  title: 'Portafolio',
  type:  'document',

  fields: [
    {
      name:  'title',
      title: 'Título del trabajo',
      type:  'string',
      validation: (Rule) => Rule.required().error('El título es obligatorio'),
    },
    {
      name:  'image',
      title: 'Imagen del tatuaje',
      type:  'image',
      options: { hotspot: true },
    },
    {
      name:  'category',
      title: 'Categoría / Estilo',
      type:  'string',
      options: {
        list: [
          { title: 'Realismo',       value: 'Realismo' },
          { title: 'Blackwork',      value: 'Blackwork' },
          { title: 'Retratos',       value: 'Retratos' },
          { title: 'Manga Completa', value: 'Manga Completa' },
          { title: 'Japonés',        value: 'Japonés' },
          { title: 'Letras',         value: 'Letras' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name:         'featured',
      title:        '¿Destacado en la página principal?',
      type:         'boolean',
      description:  'Los trabajos destacados aparecen en la sección de inicio.',
      initialValue: false,
    },
    {
      name:        'images',
      title:       'Fotos adicionales (galería)',
      type:        'array',
      of:          [{ type: 'image', options: { hotspot: true } }],
      description: 'Sube más fotos de este trabajo — aparecen en el carrusel al hacer clic en la tarjeta.',
    },
    {
      name:        'video',
      title:       'Video del trabajo (.mp4)',
      type:        'file',
      options:     { accept: 'video/mp4' },
      description: 'Sube un video .mp4 del proceso o resultado del tatuaje.',
    },
    {
      name:         'publishedAt',
      title:        'Fecha del trabajo',
      type:         'datetime',
      initialValue: () => new Date().toISOString(),
    },
  ],

  // Cómo se ve el documento en el listado del panel
  preview: {
    select: {
      title:    'title',
      category: 'category',
      media:    'image',
    },
    prepare({ title, category, media }) {
      return {
        title:    title    || 'Sin título',
        subtitle: category || 'Sin categoría',
        media,
      };
    },
  },
};
