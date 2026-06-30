import { DataTypes } from 'sequelize';
import sequelize from './index.js';

const Libro = sequelize.define(
  'Libro',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    titulo: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    autor: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    isbn: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    paginas: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    editorial: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    sinopsis: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: 'libros',
    timestamps: false,
  }
);

export default Libro;
