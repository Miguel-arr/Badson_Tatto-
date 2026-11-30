import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemas } from './schemas';

export default defineConfig({
  name:    'badson-tattoo',
  title:   'Badson Tattoo — Panel de Administración',

projectId: 'syp4tyj0',
  dataset:   'production',

  plugins: [
    structureTool(),  // Panel para gestionar documentos
    visionTool(),     // GROQ query explorer (útil para desarrollo)
  ],

  schema: {
    types: schemas,
  },
});
