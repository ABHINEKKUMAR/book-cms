const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Page = sequelize.define("Page", {
  title: DataTypes.STRING,

  slug: {
    type: DataTypes.STRING,
    unique: true
  },

  content: DataTypes.TEXT
});

module.exports = Page;