import {defineConfig} from 'sanity'
import {deskTool} from 'sanity/desk'
import schemas from './schemas/schemas'

export default defineConfig({
  projectId: 'YOUR_PROJECT_ID', // <-- REPLACE THIS with your real project ID
  dataset: 'production',
  title: 'Nway Millets Studio',
  basePath: '/studio',
  plugins: [deskTool()],
  schema: { types: schemas }
})
