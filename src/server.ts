import 'dotenv/config';
import app from './app.js';
import pool from './config/db.js'
const PORT = process.env.PORT || 5000;

async function verifyDbConnection(){
    try{
        await pool.query('SELECT 1');
        console.log('DB connected');
    }
    catch(error){
        console.error(error);
    }
}

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    verifyDbConnection();
});
