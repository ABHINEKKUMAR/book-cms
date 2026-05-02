const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Team = sequelize.define("Team", {
  name: DataTypes.STRING,
  ownerId: DataTypes.INTEGER
});

module.exports = Team;