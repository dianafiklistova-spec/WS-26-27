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

router.on('/').render('pages/home').as('home')

/**
 * Styleguide: alle Komponenten wie in Figma (für das Team zum Nachschlagen)
 */
router.on('/styleguide').render('pages/styleguide').as('styleguide')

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
