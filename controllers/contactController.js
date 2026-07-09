const Contact = require('../models/Contact')

// Create Contact
const createContact = async (req, res) => {
  try {
    const contact = await Contact.create(req.body)

    res.status(201).json(contact)
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}
// Get Contacts
const getContacts = async (req, res) => {
  try {
    const { search, favorite } = req.query

    let query = {}

    // Favorite filter
    if (favorite === '1') {
      query.is_favorite = true
    }

    // Search filter
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
      ]
    }

    const contacts = await Contact.find(query)

    res.status(200).json(contacts)
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}
//get Contacts by ID
const getContactById = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id)

    if (!contact) {
      return res.status(404).json({
        message: 'Contact not found',
      })
    }

    res.status(200).json(contact)
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}
//make favorite
const markFavorite = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id)

    if (!contact) {
      return res.status(404).json({
        message: 'Contact not found',
      })
    }

    contact.is_favorite = true

    await contact.save()

    res.status(200).json(contact)
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}
//delete contact
const removeFavorite = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id)

    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' })
    }

    contact.is_favorite = false
    await contact.save()

    res.status(200).json(contact)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
//toggleFavorite
const toggleFavorite = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id)

    if (!contact) {
      return res.status(404).json({
        message: 'Contact not found',
      })
    }

    contact.is_favorite = !contact.is_favorite

    await contact.save()

    res.status(200).json(contact)
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}
const updatePersonalNote = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id)

    if (!contact) {
      return res.status(404).json({
        message: 'Contact not found',
      })
    }

    contact.personal_note = req.body.personal_note

    await contact.save()

    res.status(200).json(contact)
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}
const getFavoriteContacts = async (req, res) => {
  try {
    const contacts = await Contact.find({ is_favorite: true })

    res.status(200).json(contacts)
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}
//getContactStats
const getContactStats = async (req, res) => {
  try {
    const total_contacts = await Contact.countDocuments()

    const favorite_contacts = await Contact.countDocuments({
      is_favorite: true,
    })

    const contacts_with_notes = await Contact.countDocuments({
      personal_note: { $ne: '' },
    })

    res.status(200).json({
      total_contacts,
      favorite_contacts,
      contacts_with_notes,
    })
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}
module.exports = {
  createContact,
  getContacts,
  getContactById,
  markFavorite,
  removeFavorite,
  toggleFavorite,
  updatePersonalNote,
  getFavoriteContacts,
  getContactStats,
}
