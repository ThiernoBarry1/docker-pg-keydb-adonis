import { defineConfig } from '@adonisjs/lucid'
import env from '#start/env'

const databaseConfig = defineConfig({
  connection: 'pg',
  connections: {
    pg: {
      client: 'pg',
      connection: {
        host: env.get('BD_HOST'),
        port: Number(env.get('BD_PORT')),
        user: env.get('BD_USER'),
        password: env.get('BD_PASSWORD'),
        database: env.get('BD_DATABASE'),
      },
      migrations: {
        naturalSort: true,
      },
      debug: env.get('DB_DEBUG', false),
    },
  },
})

export default databaseConfig
