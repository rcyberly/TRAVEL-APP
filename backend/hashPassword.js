const bcrypt = require("bcrypt");

const plainPasswords = ["admin123", "vendor123", "customer123"];

plainPasswords.forEach(async (pw) => {
  const hash = await bcrypt.hash(pw, 10);
  console.log(`${pw} → ${hash}`);
});
