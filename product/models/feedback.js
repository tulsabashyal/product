const { Model, DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

class Feedback extends Model {}

Feedback.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    company: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    service: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isIn: {
          args: [["web-development", "seo", "digital-marketing", "ecommerce"]],
          msg: "Service must be one of 'web-development', 'seo', 'digital-marketing', or 'ecommerce'.",
        },
      },
    },
    rating: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isIn: {
          args: [["excellent", "good", "average", "poor", "very-poor"]],
          msg: "Rating must be one of 'excellent', 'good', 'average', 'poor', or 'very-poor'.",
        },
      },
    },
    feedback: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Feedback",
    tableName: "feedbacks", // Database table name
    timestamps: true, // Adds createdAt and updatedAt
  }
);

module.exports = Feedback;
