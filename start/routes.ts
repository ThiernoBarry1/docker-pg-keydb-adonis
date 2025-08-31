/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'

import Database from '@adonisjs/lucid/services/db'
import Redis from '@adonisjs/redis/services/main'
router.on('/').render('pages/home')
router.get('/no', async () => {
  // ping KeyDB
  const pong = await Redis.append('hello', 'value')
  console.log('redis ok=', pong)
  // ping DB
  const [{ now }] = await Database.rawQuery('SELECT NOW() as now')

  return {
    ok: true,
    db_time: now,
    keydb: pong,
  }
})
