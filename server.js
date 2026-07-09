const express = require('express')
const dotenv = require('dotenv')
const connectDB = require('./config/db')

dotenv.config()

connectDB()

const app = express()

app.use(express.json())

app.use('/api/contacts', require('./routes/contactRoutes'))

const PORT = process.env.PORT || 5000

// Start server only if this file is run directly
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`)
  })
}

module.exports = app
