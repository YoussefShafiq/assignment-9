import { JWT_SECRET } from "../../configs/app.config.js";
import jwt from "jsonwebtoken";


export async function verifyToken(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Unauthorized" });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, JWT_SECRET);

        req.id = decoded.id;

        next();
    } catch (err) {
        return res.status(401).json({ message: err?.message });
    }

}