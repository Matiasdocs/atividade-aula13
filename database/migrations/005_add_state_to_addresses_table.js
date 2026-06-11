export async function up(db) {
    await db.query(`
      ALTER TABLE addresses
      ADD COLUMN IF NOT EXISTS state TEXT NULL
    `)
  }
  
  export async function down(db) {
    await db.query(`
      ALTER TABLE addresses
      DROP COLUMN IF EXISTS state
    `)
  }