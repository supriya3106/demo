require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
 user:process.env.DB_USER,
 host:process.env.DB_HOST,
 database:process.env.DB_NAME,
 password:process.env.DB_PASSWORD,
 port:parseInt(process.env.DB_PORT || '5432'),
 max:10,
 idleTimeoutMillis:30000
});

console.log("Database connection pool established successfully.");

async function getStudentByEmail(emailInput){
const secureQuery = 'SELECT id, name, email FROM students WHERE email = $1';
const parameters=[emailInput];

try{
  const result = await pool.query(secureQuery,parameters);
  if(result.rows.length > 0)
  {
   console.log("\n[SUCCESS] Record Found:");
   console.table(result.rows);
  }
  else{
   console.log(`\n[INFO] No records matched search query parameters for: ${emailInput}`);
  }
  }
catch(error){
   console.error("\n[ERROR] An error occured executing the database query:",error.message);
}
}
async function runLab(){
  console.log("\n--- Executing Safe Parameterizes Query---");
  await getStudentByEmail('rohit@gmail.com');
  
  console.log("\n---Testing Non-Existent Record Query ---");
  
  await getStudentByEmail('supriya@gmail.com');
  
 
   await pool.end();
 console.log("\nConnection pool closed cleanly. Lab execution completed.");  
}
runLab();

