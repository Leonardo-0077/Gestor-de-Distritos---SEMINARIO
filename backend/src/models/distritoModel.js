// src/models/distritoModel.js
// Acceso a datos – consultas MySQL con Promesas
const db = require('../config/db');

const DistritoModel = {
  async getAll({ page = 1, limit = 10, q = '' }) {
    const offset = (page - 1) * limit;
    const search = `%${q}%`;

    const dataQuery = `
      SELECT id_dis, nom_dis, cod_postal, poblacion
      FROM distritos
      WHERE CAST(id_dis AS CHAR) LIKE ?
         OR nom_dis    LIKE ?
         OR cod_postal LIKE ?
      ORDER BY id_dis
      LIMIT ? OFFSET ?
    `;
    const countQuery = `
      SELECT COUNT(*) AS total
      FROM distritos
      WHERE CAST(id_dis AS CHAR) LIKE ?
         OR nom_dis    LIKE ?
         OR cod_postal LIKE ?
    `;

    const [[rows], [[{ total }]]] = await Promise.all([
      db.query(dataQuery,  [search, search, search, limit, offset]),
      db.query(countQuery, [search, search, search]),
    ]);

    return { rows, total };
  },

  async getById(id) {
    const [rows] = await db.query(
      'SELECT id_dis, nom_dis, cod_postal, poblacion FROM distritos WHERE id_dis = ?',
      [id]
    );
    return rows[0] || null;
  },

  async create({ nom_dis, cod_postal, poblacion }) {
    const [result] = await db.query(
      'INSERT INTO distritos (nom_dis, cod_postal, poblacion) VALUES (?, ?, ?)',
      [nom_dis, cod_postal, poblacion || 0]
    );
    return result.insertId;
  },

  async update(id, { nom_dis, cod_postal, poblacion }) {
    const [result] = await db.query(
      'UPDATE distritos SET nom_dis = ?, cod_postal = ?, poblacion = ? WHERE id_dis = ?',
      [nom_dis, cod_postal, poblacion || 0, id]
    );
    return result.affectedRows;
  },

  async remove(id) {
    const [result] = await db.query(
      'DELETE FROM distritos WHERE id_dis = ?',
      [id]
    );
    return result.affectedRows;
  },
};

module.exports = DistritoModel;