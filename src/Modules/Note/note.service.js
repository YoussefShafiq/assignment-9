import mongoose from "mongoose"
import noteModel from "../../DB/Models/note.model.js"
import userModel from "../../DB/Models/user.model.js"
import { notFoundException, badRequestException, notAuthorizedException } from "../../utils/failResponse.js"

export async function getNotes(userId, page = 1, limit = 5) {
    page = Number(page)
    limit = Number(limit)

    const skip = (page - 1) * limit

    const totalNotes = await noteModel.countDocuments({ userId })

    const notes = await noteModel
        .find({ userId })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)

    return {
        pagination: {
            currentPage: page,
            totalPages: Math.ceil(totalNotes / limit),
            totalItems: totalNotes,
            itemsPerPage: limit,
            hasNextPage: page * limit < totalNotes,
            hasPrevPage: page > 1
        },
        notes
    }
}

export async function getNoteDetails(userId, _id) {
    const note = await noteModel.findById(_id)

    if (!note) {
        notFoundException('note not found')
    }

    if (note.userId != userId) {
        notAuthorizedException('you are not authorized to retrieve this note')
    }

    return note
}

export async function getNotebyContent(userId, content) {
    const note = await noteModel.findOne({ content, userId })

    if (!note) {
        notFoundException('no note found with this content')
    }

    if (note.userId != userId) {
        notAuthorizedException('you are not authorized to retrieve this note')
    }

    return note
}

export async function getAllNotesWithUser(userId) {
    const notes = await noteModel.find({ userId }).populate({
        path: 'userId',
        select: 'name email',
    }).select([
        'title',
        'content',
    ])

    return notes
}

export async function getAllNotesWithUserUsingAggregate(userId) {
    // const notes = await noteModel.find({ userId }).populate({
    //     path: 'userId',
    //     select: 'name email',
    // }).select([
    //     'title',
    //     'content',
    // ])

    const notes = await noteModel.aggregate(
        [
            {
                $match: { userId: new mongoose.Types.ObjectId(userId) }
            },
            {
                $lookup: {
                    from: 'users',
                    localField: 'userId',
                    foreignField: '_id',
                    as: 'user'
                }
            },
            {
                $project: {
                    title: 1,
                    content: 1,
                    'user._id': 1,
                    'user.name': 1,
                    'user.email': 1
                }
            },
            {
                $sort: {
                    createdAt: -1
                }
            }
        ]
    )

    return notes
}

export async function addNote(_id, body) {
    const { title, content } = body

    if (!title || !content) {
        badRequestException('title and content are required')
    }

    const existingUser = await userModel.findById(_id)

    if (!existingUser) {
        notFoundException('user not found')
    }

    const newNote = await noteModel.create({
        title, content, userId: _id
    })

    return newNote
}

export async function updateNote(noteId, userId, body) {
    const { title, content } = body
    if (!title && !content) {
        badRequestException('title or content is required')
    }

    const existingNote = await noteModel.findOne({ _id: noteId })
    if (!existingNote) {
        notFoundException('note not found')
    }

    if (existingNote.userId.toString() !== userId) {
        notAuthorizedException('you are not authorized to update this note')
    }

    existingNote.title = title || existingNote.title
    existingNote.content = content || existingNote.content

    const updatedNote = await existingNote.save()

    return updatedNote
}


export async function replaceNote(noteId, userId, body) {
    const { title, content } = body
    if (!title || !content) {
        badRequestException('title and content are required')
    }

    const existingNote = await noteModel.findOne({ _id: noteId })
    if (!existingNote) {
        notFoundException('note not found')
    }

    if (existingNote.userId.toString() !== userId) {
        notAuthorizedException('you are not authorized to update this note')
    }

    existingNote.title = title
    existingNote.content = content

    const updatedNote = await existingNote.save()

    return updatedNote
}

export async function updateAllNotesTitle(userId, body) {
    const { title } = body
    if (!title) {
        badRequestException('title is required')
    }

    const updatedNotes = await noteModel.updateMany({ userId }, { title })

    return updatedNotes
}

export async function deleteNote(noteId, userId) {

    const existingNote = await noteModel.findOne({ _id: noteId })
    if (!existingNote) {
        notFoundException('note not found')
    }

    if (existingNote.userId != userId) {
        notAuthorizedException('you are not authorized to delete this note')
    }

    await noteModel.deleteOne({ _id: noteId })

    return existingNote
}

export async function clearNotes(userId) {
    const result = await noteModel.deleteMany({ userId: new mongoose.Types.ObjectId(userId) })
    return result
}