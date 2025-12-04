const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Google@123',
    database: 'testdb2'
});

connection.connect(err => {
    if (err) return console.log(err);
    console.log("Connected to MySQL");
});

const createTableQuery = `
CREATE TABLE IF NOT EXISTS students(
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    email VARCHAR(255) UNIQUE,
    age INT
)
`;

connection.execute(createTableQuery, err => {
    if (err) return console.log(err);
    console.log("Students table is created successfully");
});

module.exports = connection;
