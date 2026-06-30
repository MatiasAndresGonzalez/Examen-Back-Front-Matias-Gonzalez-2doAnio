import dotenv from 'dotenv';
import sequelize from '../models/index.js';
import Libro from '../models/Libro.js';
import Taller from '../models/Taller.js';

dotenv.config();

const libros = [
  {
    titulo: 'Emamamma',
    autor: 'Aksdkdcjsdnb',
    isbn: 'Qkdcdc,klñs',
    paginas: 189,
    editorial: 'Smcjndjin',
    sinopsis: 'Akcskekmclpvókvók+pgtvbkñlbnkjjkfdksñlknivodhbaehwb',
  },
  {
    titulo: 'Akjcjencohjebnoshbchsc',
    autor: 'Skcjeirhjbfuwyhrvbsdm',
    isbn: 'Cjnoejacod',
    paginas: 425,
    editorial: 'Skmcpjknd',
    sinopsis: 'Cjkxnjbhjbcaohcobucdasñkncp',
  },
  {
    titulo: 'A,osnfjnzc',
    autor: 'Cjksnacijnd',
    isbn: 'Camksjknad',
    paginas: 275,
    editorial: 'Gkdaciucasdjkbchb',
    sinopsis: 'Ckjacnbjkcjknajcduiahuipdpiugfieuggfwepgp',
  },
];

const talleres = [
  {
    nombre: 'Emamamma',
    profesor: 'Aksdkdcjsdnb',
    diracionMeses: 8,
    costo: 18958,
    diaHorario: 'Smcjndjin',
    requisito: 'Akcskekmclpvókvók+pgtvbkñlbnkjjkfdksñlknivodhbaehwb',
  },
  {
    nombre: 'Tkmsokccd',
    profesor: 'Fjksxnpjacda',
    diracionMeses: 6,
    costo: 20157,
    diaHorario: 'Skkmscdsdd',
    requisito: 'AkcskFmcknjkfjkvfvsddfbfgbgfgbgsgbfgbfgbfgb',
  },
  {
    nombre: 'Wkzmxk n jbj bzbc ',
    profesor: 'Gmfvnjasjdsdnb',
    diracionMeses: 12,
    costo: 14000,
    diaHorario: 'Akjscnjbvsb',
    requisito: 'Fklmcoaovvblkkzjksdfagkhlkfhdn vkñljvabñjkvbñdf',
  },
];


const run = async () => {
  try {
    await sequelize.authenticate();
    console.log('Conexion a la BD OK');

    await Libro.bulkCreate(libros, { ignoreDuplicates: true });
    console.log(`Se cargaron ${libros.length} libros correctamente`);

    await Taller.bulkCreate(talleres, { ignoreDuplicates: true });
    console.log(`Se cargaron ${talleres.length} talleres correctamente`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error al ejecutar el seed:', error.message);
    process.exit(1);
  }
};

run();
