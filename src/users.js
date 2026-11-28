'use strict';

/**
 * Data access for the users table.
 * `db` is a better-sqlite3 Database instance.
 */

function getUserById(db, id) {
  return db.prepare('SELECT id, name, email FROM users WHERE id = ?').get(id);
}

module.exports = { getUserById };
