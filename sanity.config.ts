import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'

import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',

  title: 'Rossoneri Reflections',

  projectId: 'kt1p63mx',

  dataset: 'production',

  plugins: [structureTool()],

  schema: {
    types: schemaTypes,
  },
})