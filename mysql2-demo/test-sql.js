const mysql = require('mysql2/promise');
const pool = mysql.createPool({
host: 'localhost',
port: 3307,
user: 'root',
password: '',
database: 'smartstage',
});
async function getStages() {
const [rows] = await pool.query('SELECT * FROM stages');
return rows;
}
async function main() {
console.log(await getStages());
}
main().catch(console.error).finally(() => pool.end());