// src/controllers/distritoController.js
// Lógica de negocio – gestión de errores y paginación
const DistritoModel = require('../models/distritoModel');

const DistritoController = {
  async index(req, res) {
    try {
      const page  = Math.max(1, parseInt(req.query.page)  || 1);
      const limit = Math.max(1, parseInt(req.query.limit) || 10);
      const q     = (req.query.q || '').trim();

      const { rows, total } = await DistritoModel.getAll({ page, limit, q });
      const totalPages      = Math.ceil(total / limit);

      res.json({ data: rows, meta: { total, page, limit, totalPages } });
    } catch (err) {
      console.error('[DistritoController.index]', err);
      res.status(500).json({ error: 'Error al obtener los distritos.' });
    }
  },

  async show(req, res) {
    try {
      const distrito = await DistritoModel.getById(req.params.id);
      if (!distrito) return res.status(404).json({ error: 'Distrito no encontrado.' });
      res.json(distrito);
    } catch (err) {
      console.error('[DistritoController.show]', err);
      res.status(500).json({ error: 'Error al obtener el distrito.' });
    }
  },

  async store(req, res) {
    try {
      const { nom_dis, cod_postal, poblacion } = req.body;
      if (!nom_dis || !cod_postal) {
        return res.status(400).json({ error: 'nom_dis y cod_postal son obligatorios.' });
      }
      const insertId = await DistritoModel.create({ nom_dis, cod_postal, poblacion });
      res.status(201).json({ message: 'Distrito creado.', id_dis: insertId });
    } catch (err) {
      console.error('[DistritoController.store]', err);
      res.status(500).json({ error: 'Error al crear el distrito.' });
    }
  },

  async update(req, res) {
    try {
      const { nom_dis, cod_postal, poblacion } = req.body;
      if (!nom_dis || !cod_postal) {
        return res.status(400).json({ error: 'nom_dis y cod_postal son obligatorios.' });
      }
      const affected = await DistritoModel.update(req.params.id, { nom_dis, cod_postal, poblacion });
      if (!affected) return res.status(404).json({ error: 'Distrito no encontrado.' });
      res.json({ message: 'Distrito actualizado.' });
    } catch (err) {
      console.error('[DistritoController.update]', err);
      res.status(500).json({ error: 'Error al actualizar el distrito.' });
    }
  },

  async destroy(req, res) {
    try {
      const affected = await DistritoModel.remove(req.params.id);
      if (!affected) return res.status(404).json({ error: 'Distrito no encontrado.' });
      res.json({ message: 'Distrito eliminado.' });
    } catch (err) {
      console.error('[DistritoController.destroy]', err);
      res.status(500).json({ error: 'Error al eliminar el distrito.' });
    }
  },
};

module.exports = DistritoController;