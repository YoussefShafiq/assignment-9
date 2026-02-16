import { Router } from "express";
import { verifyToken } from "../../Middlewares/auth.middleware.js";
import successResponse from "../../utils/successResponse.js";
import { addNote, clearNotes, deleteNote, getAllNotesWithUser, getAllNotesWithUserUsingAggregate, getNotebyContent, getNoteDetails, getNotes, replaceNote, updateAllNotesTitle, updateNote } from "./note.service.js";


const noteRouter = Router()

noteRouter.get('/', verifyToken, async (req, res) => {
    const result = await getNotes(req.id, req.query.page, req.query.limit)
    return successResponse({ res, data: result, message: 'notes retrieved successfully', statusCode: 200 })
})

noteRouter.get('/byContent', verifyToken, async (req, res) => {
    const result = await getNotebyContent(req.id, req.query.content)
    return successResponse({ res, data: result, message: 'note retrieved successfully', statusCode: 200 })
})

noteRouter.get('/all', verifyToken, async (req, res) => {
    const result = await getAllNotesWithUser(req.id)
    return successResponse({ res, data: result, message: 'note retrieved successfully', statusCode: 200 })
})

noteRouter.get('/all/aggregate', verifyToken, async (req, res) => {
    const result = await getAllNotesWithUserUsingAggregate(req.id)
    return successResponse({ res, data: result, message: 'note retrieved successfully', statusCode: 200 })
})

noteRouter.delete('/clear', verifyToken, async (req, res) => {
    const result = await clearNotes(req.id)
    return successResponse({ res, data: result, message: 'notes cleared successfully', statusCode: 200 })
})

noteRouter.get('/:noteId', verifyToken, async (req, res) => {
    const result = await getNoteDetails(req.id, req.params.noteId)
    return successResponse({ res, data: result, message: 'note retrieved successfully', statusCode: 200 })
})

noteRouter.post('/add', verifyToken, async (req, res) => {
    const result = await addNote(req.id, req.body)
    return successResponse({ res, data: result, message: 'note added successfully', statusCode: 201 })
})

noteRouter.patch('/updateAllNotesTitle', verifyToken, async (req, res) => {
    const result = await updateAllNotesTitle(req.id, req.body)
    return successResponse({ res, data: result, message: 'notes updated successfully', statusCode: 200 })
})

noteRouter.patch('/:noteId', verifyToken, async (req, res) => {
    const result = await updateNote(req.params.noteId, req.id, req.body)
    return successResponse({ res, data: result, message: 'note updated successfully', statusCode: 200 })
})

noteRouter.put('/:noteId', verifyToken, async (req, res) => {
    const result = await replaceNote(req.params.noteId, req.id, req.body)
    return successResponse({ res, data: result, message: 'note updated successfully', statusCode: 200 })
})

noteRouter.delete('/:noteId', verifyToken, async (req, res) => {
    const result = await deleteNote(req.params.noteId, req.id)
    return successResponse({ res, data: result, message: 'note deleted successfully', statusCode: 200 })
})

export default noteRouter