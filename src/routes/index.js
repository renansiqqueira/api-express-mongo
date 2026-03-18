import express from 'express';
import livrosRoutes from './livrosRoutes.js';
import autoresRoutes from  './autorRoutes.js'


const routes = (app) => {
    app.route('/').get((req, res) => res.status(200).send("Curso de Express.js"));

    app.use(express.json(), livrosRoutes, autoresRoutes);
}


export default routes;