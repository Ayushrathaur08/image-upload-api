const express = require("express");

const router = express.Router();
const multer=require('multer');
const { saveItem, getItem } = require("../Controllers/itemController");

// Use multer for file uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});
const upload = multer({ storage });

/**
 * @swagger
 * /api/items:
 *   post:
 *     summary: Upload an item with image
 *     consumes:
 *       - multipart/form-data
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               validity:
 *                 type: string
 *                 format: date
 *     responses:
 *       200:
 *         description: Item saved successfully
 *
 *   get:
 *     summary: Get all items with pagination
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: A list of items
 */


router.post('/', upload.single('image'), saveItem)

router.get("/", getItem);

module.exports = router;