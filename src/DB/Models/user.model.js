import { model, Schema } from "mongoose";
import { decrypt } from "../../utils/crypto.util.js";

const userSchema = new Schema({
    name: {
        type: String,
        requried: true,
        minLength: [3, 'name must be at least 3 characters long'],
        maxLength: [50, 'name must be at most 50 character long']
    },
    email: {
        type: String,
        required: true,
        unique: true,
        validate: {
            validator: (val) => {
                return val.endsWith('@gmail.com') || val.endsWith('@yahoo.com') || val.endsWith('@outlook.com')
            },
            message: 'invalid email domain (only gmail, yahoo, and outlook domains are allowed)'
        }
    },
    password: {
        type: String,
        required: true,
        minLength: [6, 'password must be at least 6 characters long'],
        select: false
    },
    phone: {
        type: String,
        required: true,
        get: function (value) {
            try {
                return decrypt(value);
            } catch {
                return value;
            }
        }
    },
    DOB: {
        type: Date,
        validate: {
            validator: (val) => {
                const age = getAge(val)
                return age >= 18 && age <= 60
            },
            message: 'age must be between 18 and 60 years'
        }
    }
}, {
    timestamps: true,
    virtuals: true,
    toJSON: {
        virtuals: true,
        getters: true
    },
    toObject: {
        virtuals: true,
        getters: true
    },
})

userSchema.virtual('age').get(function () {
    if (!this.DOB)
        return
    return getAge(this.DOB)
})

const getAge = (DOB) => {
    const currentYear = new Date().getFullYear()
    const birthYear = DOB.getFullYear()
    return currentYear - birthYear
}

const userModel = model('user', userSchema)

export default userModel