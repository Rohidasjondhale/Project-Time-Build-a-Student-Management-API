const db = require('../utils/db-connection');


const addEntries = (req, res) => {
    const { name, email, age } = req.body;
    const insertQuery = 'INSERT INTO students (name, email, age) VALUES (?, ?, ?)';

    db.execute(insertQuery, [name, email, age], (err) => {
        if (err) return res.status(500).send(err.message);

        console.log("INSERTED:", name);
        res.status(200).send("Student added successfully");
    });
};


const getAllStudents = (req, res) => {
    const query = "SELECT * FROM students";

    db.execute(query, (err, rows) => {
        if (err) return res.status(500).send(err.message);

        res.json(rows);
    });
};


const getStudentById = (req, res) => {
    const { id } = req.params;
    const query = "SELECT * FROM students WHERE id = ?";

    db.execute(query, [id], (err, rows) => {
        if (err) return res.status(500).send(err.message);
        if (rows.length === 0) return res.status(404).send("Student not found");

        res.json(rows[0]);
    });
};


const updateEntries = (req, res) => {
    const { id } = req.params;
    const { name, email, age } = req.body;

    const updateQuery =
        "UPDATE students SET name=?, email=? WHERE id=?";

    db.execute(updateQuery, [name, email, id], (err, result) => {
        if (err) return res.status(500).send(err.message);
        if (result.affectedRows === 0) return res.status(404).send("Student not found");

        console.log("UPDATED ID:", id);
        res.send("Student updated successfully");
    });
};


const deleteEntries = (req, res) => {
    const { id } = req.params;

    const deleteQuery = "DELETE FROM students WHERE id = ?";

    db.execute(deleteQuery, [id], (err, result) => {
        if (err) return res.status(500).send(err.message);
        if (result.affectedRows === 0) return res.status(404).send("Student not found");

        console.log("DELETED ID:", id);
        res.send("Student deleted successfully");
    });
};

module.exports = {
    addEntries,
    getAllStudents,
    getStudentById,
    updateEntries,
    deleteEntries
};
