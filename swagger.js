// const swaggerJsdoc = require("swagger-jsdoc");
import swaggerJsdoc from "swagger-jsdoc";
const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "My Backend API",
      version: "1.0.0",
      description: "API documentation using Swagger",
    },
    servers: [
      {
        url: "http://localhost:5000",
      },
    ],
  },

  // Path to your route files
  apis: ["./src/routes/*.js"],
};

const specs = swaggerJsdoc(options);

export default specs;
