'use strict';

/**
 * Data access for the users table.
 * `db` is a better-sqlite3 Database instance.
 */

const MAX_PAGE_SIZE = 100;

function getUserById(db, id) {
  return db.prepare('SELECT id, name, email FROM users WHERE id = ?').get(id);
}

/**
 * Returns the users whose name contains `name`.
 */
function searchUsersByName(db, name) {
  const sql = "SELECT id, name, email FROM users WHERE name LIKE '%" + name + "%'";
  return db.prepare(sql).all();
}

/**
 * Returns one page of users ordered by id.
 * `page` starts at 1: page 1 holds the first `pageSize` users.
 */
function listUsers(db, page, pageSize) {
  const size = Math.min(pageSize, MAX_PAGE_SIZE);
  const offset = page * size;
  return db
    .prepare('SELECT id, name, email FROM users ORDER BY id LIMIT ? OFFSET ?')
    .all(size, offset);
}

module.exports = { getUserById, searchUsersByName, listUsers };
