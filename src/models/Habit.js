import { Schema, models, model } from "mongoose";

const habitSchema = new Schema({
        title: {
            type: String,
            require: true,
            trim: true
        },
        description: {
            type: String,
            require: true,
            trim: true
        }
    }, {
        timestamps: true,
    })


export default models.Habit || model('Habit', habitSchema)