import { model, Schema } from "mongoose";


const noteSchema = new Schema({
    title: {
        type: String,
        required: true,
        minLength: [3, 'title must be at least 3 characters long'],
        maxLength: [150, 'title must be at most 150 characters long'],
        validate: {
            validator: (val) => {
                return val.trim().toUpperCase() !== val.trim()
            },
            message: 'title cannot be in uppercase only'
        }
    },
    content: {
        type: String,
        required: true,
        minLength: [10, 'content must be at least 10 characters long'],
        maxLength: [1500, 'content must be at most 1500 characters long'],
    },
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'user'
    }
}, {
    timestamps: true,
    virtuals: true,
    toJSON: {
        virtuals: true
    },
    toObject: {
        virtuals: true
    }
})

const noteModel = model('note', noteSchema)

export default noteModel