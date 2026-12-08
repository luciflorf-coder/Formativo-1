import { DataTypes } from 'sequelize';
import { sequelize } from '../db/conexion.js';

export const Aventurero = sequelize.define('Aventurero', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  clase: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  gremioId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'gremios',
      key: 'id'
    }
  }
}, {
  tableName: 'aventureros',
  timestamps: true
});