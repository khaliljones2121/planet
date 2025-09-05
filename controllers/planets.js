import express from 'express';
const router = express.Router();
import Planet from '../models/planet.js';

// Index: GET /planets
router.get('/', async (req, res) => {
    const planets = await Planet.find();
    res.render('index', { planets });
});

// New: GET /planets/new
router.get('/new', (req, res) => {
    res.render('new');
});

// Create: POST /planets
router.post('/', async (req, res) => {
    const planet = new Planet({
        name: req.body.name,
        distanceFromSun: req.body.distanceFromSun,
        hasRings: req.body.hasRings === 'on',
        isHabitable: req.body.isHabitable === 'on',
        description: req.body.description
    });
    await planet.save();
    res.redirect('/planets');
});

// Show: GET /planets/:id
router.get('/:id', async (req, res) => {
    const planet = await Planet.findById(req.params.id);
    res.render('show', { planet });
});

// Edit: GET /planets/:id/edit
router.get('/:id/edit', async (req, res) => {
    const planet = await Planet.findById(req.params.id);
    res.render('edit', { planet });
});

// Update: PUT /planets/:id
router.put('/:id', async (req, res) => {
    await Planet.findByIdAndUpdate(req.params.id, {
        name: req.body.name,
        distanceFromSun: req.body.distanceFromSun,
        hasRings: req.body.hasRings === 'on',
        isHabitable: req.body.isHabitable === 'on',
        description: req.body.description
    });
    res.redirect(`/planets/${req.params.id}`);
});

// Delete: DELETE /planets/:id
router.delete('/:id', async (req, res) => {
    await Planet.findByIdAndDelete(req.params.id);
    res.redirect('/planets');
});

export default router;
