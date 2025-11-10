const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const ContactUs = sequelize.define(
  "ContactUs",
  {
    submission_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isEmail: {
          msg: "Email address is not valid.",
        },
      },
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isNumeric: {
          msg: "Phone number must contain only numbers.",
        },
        len: {
          args: [10, 15],
          msg: "Phone number must be between 10 and 15 digits.",
        },
      },
    },
    country: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    job_title: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    job_description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    customer_inquiries: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    timestamps: true, // Adds `createdAt` and `updatedAt` fields
  }
);

module.exports = ContactUs;
