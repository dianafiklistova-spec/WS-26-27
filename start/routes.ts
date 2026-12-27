/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import { controllers } from '#generated/controllers'
import router from '@adonisjs/core/services/router'

router.get('/', [controllers.Spot, 'index']).as('home')

router
  .group(() => {
    router.get('signup', [controllers.NewAccount, 'create'])
    router.post('signup', [controllers.NewAccount, 'store'])

    router.get('login', [controllers.Session, 'create'])
    router.post('login', [controllers.Session, 'store'])
  })
  .use(middleware.guest())

router
  .group(() => {
    router.on('/dashboard').render('pages/dashboard').as('dashboard')
    router.post('logout', [controllers.Session, 'destroy'])
    // Spot erstellen (US-04): Formular anzeigen
    router.get('spots/create', [controllers.Spot, 'create']).as('spots.create')
    // Spot erstellen (US-04): abgeschickte Eingaben speichern
    router.post('spots', [controllers.Spot, 'store']).as('spots.store')

    // Eigenes Profil (US-02)
    router.get('profile', [controllers.Profile, 'show'])
    router.get('profile/edit', [controllers.Profile, 'edit'])
    router.post('profile', [controllers.Profile, 'update'])
  })
  .use(middleware.auth())

/**
 * Admin-Bereich (US-09): erst Login prüfen, dann die Rolle "admin"
 */
router
  .group(() => {
    router.on('/').render('pages/admin/index').as('admin.index')
  })
  .prefix('admin')
  .use([middleware.auth(), middleware.admin()])

/**
 * Einstellungen: Passwort ändern (US-03)
 */
router
  .group(() => {
    router.get('password', [controllers.Password, 'edit'])
    router.post('password', [controllers.Password, 'update'])
  })
  .prefix('settings')
  .use(middleware.auth())
