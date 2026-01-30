import express from 'express';
import chats from './data/dummy.js';
import dotenv from 'dotenv';
dotenv.config();
const app = express();



app.use(express.json());

app.get('/', (req,res) => {
    res.send("Welcome to the chat app API");
});

app.get('/chat', (req,res)=> {
    res.send(chats)
});

app.get('/chat/:id', (req,res) => {
    const chatId = chats.find(c => c.id === req.params.id);

    if (!chatId) {
        return res.status(404).json({ message: "Chat not found" });
    }

    res.json(chatId);
});

const PORT = process.env.PORT || 8000; 

app.listen(8000, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});




