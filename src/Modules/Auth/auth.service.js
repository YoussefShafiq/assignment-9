import { JWT_SECRET } from "../../../configs/app.config.js"
import userModel from "../../DB/Models/user.model.js"
import { encrypt } from "../../utils/crypto.util.js";
import { conflictException, notFoundException } from "../../utils/failResponse.js"
import bcrypt from 'bcryptjs'
import jwt from "jsonwebtoken";


export async function signup(body) {
    const { name, email, password, phone, DOB } = body
    const exsistingUser = await userModel.findOne({ email }).select('+password')

    if (exsistingUser) {
        conflictException('email already exists')
    }
    const hashedPassword = await bcrypt.hash(password, 10)
    const encryptedPhone = encrypt(phone)

    const newUser = await userModel.create({
        name, email, password: hashedPassword, phone: encryptedPhone, DOB
    })

    return newUser
}

export async function login(body) {
    const { email, password } = body

    const user = await userModel.findOne({ email }).select('+password')
    if (!user) {
        notFoundException('invalid credentials')
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
        notFoundException('invalid credentials')
    }

    const token = jwt.sign({
        id: user._id, email: user.email
    },
        JWT_SECRET,
        { expiresIn: "1h" })

    return {
        token
    }

}