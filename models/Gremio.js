import { DataTypes } from 'sequelize';
import { sequelize } from '../db/conexion.js';

export const Gremio = sequelize.define('Gremio', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true
  },
  ciudadSede: {
    type: DataTypes.STRING(100),
    allowNull: false
  }
}, {
  tableName: 'gremios',
  timestamps: true
});