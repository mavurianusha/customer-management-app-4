// server/models/customerModel.js
const { run, get, all } = require("../dbInit");

const findAll = async () => {
  return await all("SELECT * FROM customers ORDER BY id DESC");
};

const findById = async (id) => {
  return await get("SELECT * FROM customers WHERE id = ?", [id]);
};

const create = async ({ first_name, last_name, phone_number }) => {
  const r = await run(
    "INSERT INTO customers (first_name, last_name, phone_number) VALUES (?, ?, ?)",
    [first_name, last_name, phone_number]
  );
  return await findById(r.lastID);
};

const update = async (id, { first_name, last_name, phone_number }) => {
  const r = await run(
    "UPDATE customers SET first_name = ?, last_name = ?, phone_number = ? WHERE id = ?",
    [first_name, last_name, phone_number, id]
  );
  return r.changes;
};

const remove = async (id) => {
  const r = await run("DELETE FROM customers WHERE id = ?", [id]);
  return r.changes;
};

module.exports = { findAll, findById, create, update, remove };
