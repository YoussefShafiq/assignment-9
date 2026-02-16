import crypto from "crypto";
import { ENCRYPTION_SECRET } from "../../configs/app.config.js";

const algorithm = "aes-256-cbc";

// Convert secret to 32-byte buffer
const key = crypto
    .createHash("sha256")
    .update(ENCRYPTION_SECRET)
    .digest();

export const encrypt = (text) => {
    const iv = crypto.randomBytes(16); // random initialization vector

    const cipher = crypto.createCipheriv(algorithm, key, iv);

    let encrypted = cipher.update(text, "utf8", "hex");
    encrypted += cipher.final("hex");

    // Store IV + encrypted text together
    return iv.toString("hex") + ":" + encrypted;
};

export const decrypt = (encryptedText) => {
    const [ivHex, encrypted] = encryptedText.split(":");

    const iv = Buffer.from(ivHex, "hex");

    const decipher = crypto.createDecipheriv(algorithm, key, iv);

    let decrypted = decipher.update(encrypted, "hex", "utf8");
    decrypted += decipher.final("utf8");

    return decrypted;
};
