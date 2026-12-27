// das Model City steht für die Tabelle cities
import City from '#models/city'
// das Model Category steht für die Tabelle categories
import Category from '#models/category'
// das Model Spot steht für die Tabelle spots
import Spot from '#models/spot'
// Vine prüft die Eingaben aus dem Formular
import vine from '@vinejs/vine'
// HttpContext enthält alles zur aktuellen Anfrage (request, response, auth ...)
import type { HttpContext } from '@adonisjs/core/http'

// Regeln für das Formular, alle vier Felder sind Pflicht
const spotValidator = vine.create({
  // Beschreibung: Text, ohne Leerzeichen am Rand, höchstens 1000 Zeichen
  text: vine.string().trim().maxLength(1000),
  // Name des Ortes, höchstens 150 Zeichen wie in der Datenbank
  locationName: vine.string().trim().maxLength(150),
  // die gewählte Stadt muss in der Tabelle cities existieren
  cityId: vine.number().exists({ table: 'cities', column: 'id' }),
  // die gewählte Kategorie muss in der Tabelle categories existieren
  categoryId: vine.number().exists({ table: 'categories', column: 'id' }),
})

// Controller für die Spots (US-04)
export default class SpotController {
  // zeigt den Feed auf der Startseite (US-07)
  async index({ request, view }: HttpContext) {
    // Seitenzahl aus der Adresse lesen, ohne Angabe ist es Seite 1
    const page = request.input('page', 1)
    // Spots samt Nutzer, Stadt und Kategorie holen, neueste zuerst, 10 pro Seite
    const spots = await Spot.query()
      .preload('user')
      .preload('city')
      .preload('category')
      .orderBy('created_at', 'desc')
      .paginate(page, 10)
    // die Seiten-Links sollen auf die Startseite zeigen
    spots.baseUrl('/')
    // Startseite anzeigen und die Spots mitgeben
    return view.render('pages/home', { spots })
  }

  // zeigt das Formular
  async create({ view }: HttpContext) {
    // alle Städte für das Auswahlfeld holen
    const cities = await City.all()
    // alle Kategorien für das Auswahlfeld holen
    const categories = await Category.all()
    // Formular anzeigen und beide Listen mitgeben
    return view.render('pages/spots/create', { cities, categories })
  }

  // speichert den Spot
  async store({ request, response, auth, session }: HttpContext) {
    // Eingaben prüfen, bei Fehlern geht es zurück zum Formular
    const data = await request.validateUsing(spotValidator)
    // Spot speichern, userId ist der eingeloggte Nutzer
    await Spot.create({ ...data, userId: auth.getUserOrFail().id })
    // einmalige Erfolgsmeldung
    session.flash('success', 'Dein Spot wurde gespeichert.')
    // zurück zur Startseite
    return response.redirect().toRoute('home')
  }
}
