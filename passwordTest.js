const bcrypt = require("bcrypt");

async function hashpassword(password){
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log("Hashed Password:", hashedPassword);
    const isMatch = await bcrypt.compare("a", hashedPassword);
    console.log("Password Match:", isMatch);
}

hashpassword("mysecretpassword");