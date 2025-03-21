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
    // console.log(query);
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
    const result = await this.executeQuery(query, [...values, id]);
    return result.affectedRows;
  }

  async delete(id, idPreFix = "") {
    const query = `DELETE FROM ${this.tableName} WHERE ${idPreFix}id = ?`;
    const result = await this.executeQuery(query, [id]);
    return result.affectedRows;
  }

  async insertMultipleRows(data) {
    const tableName = this.tableName;
    // Validate inputs
    if (!tableName || typeof tableName !== "string") {
      throw new Error("Table name must be a non-empty string");
    }
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error("Data must be a non-empty array of objects");
    }

    // Get column names from the first object in the data array
    const columns = Object.keys(data[0]);
    if (columns.length === 0) {
      throw new Error("Data objects must have at least one key");
    }

    // Prepare the query
    // Example: INSERT INTO table (col1, col2) VALUES ($1, $2), ($3, $4), ...
    const columnString = columns.join(", "); // e.g., "col1, col2"
    const placeholders = [];
    const values = [];

    // Generate placeholders for each row
    data.forEach((row, rowIndex) => {
      const startIndex = rowIndex * columns.length + 1; // $1, $2, ... for each row
      const rowPlaceholders = columns.map(() => "?"); // e.g., $1, $2
      placeholders.push(`(${rowPlaceholders.join(", ")})`); // e.g., ($1, $2)

      // Add values for this row
      columns.forEach((column) => {
        values.push(row[column]);
      });
    });

    const placeholderString = placeholders.join(", "); // e.g., "($1, $2), ($3, $4)"
    const query = `INSERT INTO ${tableName} (${columnString}) VALUES ${placeholderString}`;

    try {
      await this.executeQuery(query, values);
      // console.log(`${data.length} rows inserted into ${tableName}`);
    } catch (err) {
      console.error("Error inserting rows:", err);
      throw err; // Re-throw the error for the caller to handle
    }
  }

  async bulkDelete(ids, idPreFix = "") {
    const placeholders = ids.map(() => "?").join(", ");
    try {
      await this.executeQuery(
        `DELETE FROM ${this.tableName} WHERE ${idPreFix}id IN (${placeholders})`,
        ids
      );
    } catch (err) {
      throw err;
    }
  }
}

module.exports = BaseModel;
