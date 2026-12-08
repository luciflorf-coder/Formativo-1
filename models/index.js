import { sequelize } from '../db/conexion.js';
import { Gremio } from './Gremio.js';
import { Aventurero } from './Aventurero.js';

Gremio.hasMany(Aventurero, {
  foreignKey: 'gremioId',
  as: 'aventureros',
  onDelete: 'RESTRICT'
});

Aventurero.belongsTo(Gremio, {
  foreignKey: 'gremioId',
  as: 'gremio'
});

export { sequelize, Gremio, Aventurero };