import postgres from '../../database/connections/postgres.js'

export default {
  name: 'liste-tables',
  alias: 'list-tables',
  description: 'Lista as tabelas do banco de dados',

  async handle() {
    try {
      const result = await postgres.query(`
        SELECT table_name
        FROM information_schema.tables
        WHERE table_schema = 'public'
          AND table_type = 'BASE TABLE'
        ORDER BY table_name
      `)

      if (result.rows.length === 0) {
        console.log('Nenhuma tabela encontrada no banco de dados.')
        return
      }

      console.log('Tabelas encontradas:')

      for (const row of result.rows) {
        console.log(`- ${row.table_name}`)
      }
    } catch (error) {
      console.error('Erro ao listar tabelas:', error.message)
      process.exit(1)
    } finally {
      await postgres.close()
    }
  },
}