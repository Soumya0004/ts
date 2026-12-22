const express = require('express');
const cors = require('cors');
const multer = require('multer');
const uploadImage = require('./services/storage.service');
const postModel = require('./models/note.model');

const app = express();
app.use(cors());
app.use(express.json());

// Configure multer for file uploads    

const upload = multer({ storage: multer.memoryStorage() });


app.post('/create-post', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'Image is required' });
        }

        const imageUrl = await uploadImage(req.file.buffer);

        const post = new postModel({
            image: imageUrl,
            caption: req.body.caption
        });
        await post.save();

        return res.status(201).json({
            message: 'Post created successfully',
            post
        });
    } catch (error) {
        console.error('Failed to create post:', error);
        return res.status(500).json({
            message: 'Failed to create post',
            error: error.message
        });
    }
});


app.get('/posts', async (req, res) => {
    try{

        const posts = await postModel.find();
        return res.status(200).json({
            message: 'Posts fetched successfully',
            posts
        });

    }catch (error) {
        return res.status(500).json({
            message: 'Failed to fetch posts',
            error: error.message
        });
    }
})

module.exports = app;