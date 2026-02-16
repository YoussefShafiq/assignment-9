import userModel from "../../DB/Models/user.model.js"
import { conflictException, notFoundException } from "../../utils/failResponse.js"


export async function updateUser(id, body) {
    const { name, email, phone, DOB } = body
    if (email) {
        const exsistingUser = await userModel.findOne({ email })
        if (exsistingUser && exsistingUser._id.toString() !== id) {
            conflictException('email already exists')
        }
    }

    const encryptedPhone = encrypt(phone)

    const updatedUser = await userModel.findByIdAndUpdate(id, {
        name, email, phone: encryptedPhone, DOB
    }, { new: true })

    return updatedUser
}

export async function deleteUser(_id) {
    const deletedUser = await userModel.deleteOne({ _id })

    if (deletedUser.deletedCount === 0) {
        notFoundException('user not found')
    }

    return deletedUser
}

export async function getUserById(id) {
    const user = await userModel.findById(id)
    return user
}