import 'dotenv/config'
import express from 'express'
import cors from 'cors'

const app = express()
const PORT = process.env.PORT || 4000
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173'

app.use(cors({ origin: CLIENT_ORIGIN }))
app.use(express.json())

// Basic health check — confirms the server boots and responds.
// No application routes/features are implemented yet.
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'codelume-server',
    message: 'CodeLume backend foundation is running. No features implemented yet.',
  })
})

app.listen(PORT, () => {
  console.log(`CodeLume server listening on http://localhost:${PORT}`)
})
