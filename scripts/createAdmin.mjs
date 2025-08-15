import bcrypt from "bcrypt";
import db from "../src/lib/db.js";  // correct relative path to db.js



async function createAdmin(email, plainPassword) {
  try {
    const hashedPassword = await bcrypt.hash(plainPassword, 10);
    const [result] = await db.execute(
      "INSERT INTO admins (email, password) VALUES (?, ?)",
      [email, hashedPassword]
    );
    console.log("Admin created successfully:", email);
  } catch (error) {
    console.error("Error creating admin:", error.message);
  } 
  // Do NOT close the pool here if you use it elsewhere
  // finally {
  //   await db.end();
  // }
}

const adminEmail = "newadmin@example.com";  // new unique email
const adminPassword = "MyNewStrongPass!";


createAdmin(adminEmail, adminPassword);
