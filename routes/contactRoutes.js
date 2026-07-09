const express = require('express')

const router = express.Router()

const {
  getContacts,
  createContact,
  getContactById,
  markFavorite,
  removeFavorite,
  toggleFavorite,
  updatePersonalNote,
  getFavoriteContacts,
  getContactStats,
} = require('../controllers/contactController')

router.post('/', createContact)
router.get('/', getContacts)
router.get('/favorites', getFavoriteContacts)
router.get('/stats', getContactStats)
router.get('/:id', getContactById)
router.post('/:id/favorite', markFavorite)
router.delete('/:id/favorite', removeFavorite)
router.patch('/:id/favorite', toggleFavorite)
router.put('/:id/note', updatePersonalNote)

module.exports = router
