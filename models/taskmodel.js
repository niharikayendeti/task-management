const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({

    title: {
        type: String,
        required: [true, "Task title is required"],
        trim: true,
        minlength: [3, "Task title must contain at least 3 characters"]
    },

    description: {
        type: String
    },

    status: {
        type: String,
        enum: ["Pending", "In Progress", "Completed"],
        default: "Pending"
    },

    priority: {
        type: String,
        enum: ["Low", "Medium", "High"],
        default: "Medium"
    },

    dueDate: {
        type: Date,
        validate: {
            validator: function(value) {
                return !value || value >= new Date(new Date().setHours(0, 0, 0, 0));
            },
            message: "Due date cannot be in the past"
        }
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Task", taskSchema);