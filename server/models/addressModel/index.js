// server/models/addressModel.js
const { run, get, all } = require("../dbInit");

const findByCustomerId = async (customerId) => {
  return await all("SELECT * FROM addresses WHERE customer_id = ? ORDER BY id DESC", [customerId]);
};

const findById = async (id) => {
  return await get("SELECT * FROM addresses WHERE id = ?", [id]);
};

const create = async (customerId, { address_details, city, state, pin_code }) => {
  const r = await run(
    `INSERT INTO addresses (customer_id, address_details, city, state, pin_code)
     VALUES (?, ?, ?, ?, ?)`,
    [customerId, address_details, city, state, pin_code]
  );
  return await findById(r.lastID);
};

const update = async (id, { address_details, city, state, pin_code }) => {
  const r = await run(
    "UPDATE addresses SET address_details = ?, city = ?, state = ?, pin_code = ? WHERE id = ?",
    [address_details, city, state, pin_code, id]
  );
  return r.changes;
};

const remove = async (id) => {
  const r = await run("DELETE FROM addresses WHERE id = ?", [id]);
  return r.changes;
};

module.exports = { findByCustomerId, findById, create, update, remove };
