const request = require('supertest')
const mongoose = require('mongoose')
const app = require('../server')
const Contact = require('../models/Contact')

describe('Contact API', () => {
  afterAll(async () => {
    await Contact.deleteMany({})
    await mongoose.connection.close()
  })

  test('Should create a contact', async () => {
    const res = await request(app).post('/api/contacts').send({
      name: 'Test User',
      email: 'test@example.com',
      phone: '01711111111',
    })

    expect(res.statusCode).toBe(201)
    expect(res.body.name).toBe('Test User')
  })

  test('Should mark contact as favorite', async () => {
    const contact = await Contact.findOne({ email: 'test@example.com' })

    const res = await request(app).post(`/api/contacts/${contact._id}/favorite`)

    expect(res.statusCode).toBe(200)
    expect(res.body.is_favorite).toBe(true)
  })

  test('Should update personal note', async () => {
    const contact = await Contact.findOne({ email: 'test@example.com' })

    const res = await request(app)
      .put(`/api/contacts/${contact._id}/note`)
      .send({
        personal_note: 'Backend Assignment',
      })

    expect(res.statusCode).toBe(200)
    expect(res.body.personal_note).toBe('Backend Assignment')
  })
})
