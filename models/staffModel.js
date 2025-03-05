const baseModel = require("./baseModel");

class StaffModel extends baseModel {
  constructor() {
    super("staff");
  }
  async findById(id) {
    super.findById(id, "staff_");
  }
  async update(id, data) {
    return super.update(id, data, "staff_");
  }

  async delete(id) {
    return super.delete(id, "staff_");
  }
}

module.exports = StaffModel;
