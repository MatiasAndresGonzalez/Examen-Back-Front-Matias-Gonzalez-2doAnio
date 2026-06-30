import { DataTypes } from 'sequelize';
import sequelize from './index.js';

const Taller = sequelize.define(
  'Taller',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nombre: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    profesor: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    duracionMeses: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    costo: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },
    diaHorario: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    requisitos: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: 'talleres',
    timestamps: false,
  }
);

export default Taller;