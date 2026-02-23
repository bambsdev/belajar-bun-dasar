const password = "rahasia";

const hashingPassword = await Bun.password.hash(password, {
  algorithm: "bcrypt",
  cost: 10,
});

const result = await Bun.password.verify("rahasia", hashingPassword, "bcrypt");

console.info(result);
