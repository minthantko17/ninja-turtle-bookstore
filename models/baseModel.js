const db = require("./dbConn");

pool = db.dbconnect;

class BaseModel {
  constructor(tableName) {
    this.tableName = tableName;
  }

  executeQuery(query, params) {
    return new Promise((resolve, reject) => {
      pool.query(query, params, (error, results) => {
        if (error) {
          reject(error);
        } else {
          resolve(results);
        }
      });
    });
  }

  async findAll() {
    const query = `SELECT * FROM ${this.tableName}`;
    const results = await this.executeQuery(query);
    return results;
  }

  async findById(id, idPreFix = "") {
    const query = `SELECT * FROM ${this.tableName} WHERE ${idPreFix}id = ?`;
    console.log(query);
    const results = await this.executeQuery(query, [id]);
    return results;
  }

  async findByKey(key, value) {
    const query = `SELECT * FROM ${this.tableName} WHERE ${key} = ?`;
    const results = await this.executeQuery(query, [value]);
    return results;
  }

  async create(data) {
    const keys = Object.keys(data).join(", "); // Convert keys to a comma-separated string
    const values = Object.values(data);
    const placeholders = values.map(() => "?").join(", "); // Generate ?, ?, ? based on number of values

    const query = `INSERT INTO ${this.tableName} (${keys}) VALUES (${placeholders})`;
    console.log(query);
    const result = await this.executeQuery(query, values);

    return result.insertId; // Returns the inserted row ID
  }

  async update(id, data, idPreFix = "") {
    const keys = Object.keys(data);
    const values = Object.values(data);
    let placeholder = "";
    keys.forEach((key) => {
      placeholder += key + "=?,";
    });

    placeholder = placeholder.slice(0, placeholder.length - 1);
    const query = `UPDATE ${this.tableName} SET ${placeholder} WHERE  ${idPreFix}id= ?`;
    console.log(query);
    const result = await this.executeQuery(query, [...values, id]);
    return result.affectedRows;
  }

  async delete(id, idPreFix = "") {
    const query = `DELETE FROM ${this.tableName} WHERE ${idPreFix}id = ?`;
    const result = await this.executeQuery(query, [id]);
    return result.affectedRows;
  }
}

module.exports = BaseModel;
