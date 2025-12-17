const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Documentation',
      version: '1.0.0',
      description: 'Documentation de ton API Gestion-produits',
    },
    servers: [
      {
        url: 'http://localhost:3000', // Remplace par l'URL de ton serveur
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    },
    security: [
      {
        bearerAuth: []
      }
    ]
  },
  apis: ['./routes/*.js'], // Chemin vers tes fichiers de routes
};

const specs = swaggerJsdoc(options);

module.exports = { swaggerUi, specs };
