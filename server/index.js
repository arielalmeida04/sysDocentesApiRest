//Inicio de servidor para la API REST de docentes
const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

// FIND ALL
app.get('/docentes', (req, res) => {
    const sql = 'SELECT * FROM docentes';
    db.query(sql, (err, results) => {
        if (err) {
            console.log('Error fetching docentes:', err);
            return res.status(500).json({ error: 'Error fetching docentes' });
        }
        res.json(results);
    });
});

// FIND BY ID
app.get('/docentes/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'SELECT * FROM docentes WHERE id = ?';
    db.query(sql, [id], (err, results) => {
        if (err) {
            console.log('Error fetching docente:', err);
            return res.status(500).json({ error: 'Error fetching docente' });
        }
        if (!results.length) {
            return res.status(404).json({ error: 'Docente no encontrado' });
        }
        res.json(results[0]);
    });
});

// CREATE
app.post('/docentes', (req, res) => {
    const { name, adress, phone, titule, area_academy, dedicacion, year_experience } = req.body;

    if (!name?.trim() || !adress?.trim() || !phone?.trim() || !titule?.trim() ||
        !area_academy?.trim() || !dedicacion?.trim() || !year_experience) {
        return res.status(400).json({ error: 'Todos los campos son requeridos' });
    }
    const years = Number(year_experience);
    if (isNaN(years) || years < 0) {
        return res.status(400).json({ error: 'Años de experiencia deben ser un número válido' });
    }

    const sql = 'INSERT INTO docentes (name, adress, phone, titule, area_academy, dedicacion, year_experience) VALUES (?, ?, ?, ?, ?, ?, ?)';
    db.query(sql, [name.trim(), adress.trim(), phone.trim(), titule.trim(), area_academy.trim(), dedicacion.trim(), years], (err, results) => {
        if (err) {
            console.log('Error creating docente:', err);
            return res.status(500).json({ error: 'Error creating docente' });
        }
        res.json({
            message: 'Docente created successfully',
            id: results.insertId,
            name: name.trim(),
            adress: adress.trim(),
            phone: phone.trim(),
            titule: titule.trim(),
            area_academy: area_academy.trim(),
            dedicacion: dedicacion.trim(),
            year_experience: years
        });
    });
});

// UPDATE
app.put('/docentes/:id', (req, res) => {
    const { id } = req.params;
    const { name, adress, phone, titule, area_academy, dedicacion, year_experience } = req.body;
    
    if (!name?.trim() || !adress?.trim() || !phone?.trim() || !titule?.trim() ||
        !area_academy?.trim() || !dedicacion?.trim() || !year_experience) {
        return res.status(400).json({ error: 'Todos los campos son requeridos' });
    }
    const years = Number(year_experience);
    if (isNaN(years) || years < 0) {
        return res.status(400).json({ error: 'Años de experiencia deben ser un número válido' });
    }

    const sql = 'UPDATE docentes SET name = ?, adress = ?, phone = ?, titule = ?, area_academy = ?, dedicacion = ?, year_experience = ? WHERE id = ?';
    db.query(sql, [name.trim(), adress.trim(), phone.trim(), titule.trim(), area_academy.trim(), dedicacion.trim(), years, id], (err, results) => {
        if (err) {
            console.log('Error updating docente:', err);
            return res.status(500).json({ error: 'Error updating docente' });
        }
        if (!results.affectedRows) {
            return res.status(404).json({ error: 'Docente no encontrado' });
        }
        res.json({ message: 'Docente updated successfully' });
    });
});

// DELETE BY ID
app.delete('/docentes/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM docentes WHERE id = ?';
    db.query(sql, [id], (err, results) => {
        if (err) {
            console.log('Error deleting docente:', err);
            return res.status(500).json({ error: 'Error deleting docente' });
        }
        if (!results.affectedRows) {
            return res.status(404).json({ error: 'Docente no encontrado' });
        }
        res.json({ message: 'Docente deleted successfully' });
    });
});

app.listen(3001, () => {
    console.log('Server is running on port 3001');
});