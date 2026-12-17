const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Temporary in-memory storage (notes reset when the server restarts)
let notes = [];
let nextId = 1;

app.get('/', (req, res) => {
  res.send('Notes App Backend is running!');
});

// Get all notes
app.get('/api/notes', (req, res) => {
  res.json(notes);
});

// Get one note
app.get('/api/notes/:id', (req, res) => {
  const note = notes.find(item => item.id === Number(req.params.id));
  if (!note) return res.status(404).json({ message: 'Note not found' });
  res.json(note);
});

// Create a note
app.post('/api/notes', (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ message: 'Title and content are required' });
  }
  const note = {
    id: nextId++,
    title: String(title),
    content: String(content),
    createdAt: new Date().toISOString()
  };
  notes.push(note);
  res.status(201).json(note);
});

// Update a note
app.put('/api/notes/:id', (req, res) => {
  const note = notes.find(item => item.id === Number(req.params.id));
  if (!note) return res.status(404).json({ message: 'Note not found' });

  const { title, content } = req.body;
  if (title !== undefined) note.title = String(title);
  if (content !== undefined) note.content = String(content);
  res.json(note);
});

// Delete a note
app.delete('/api/notes/:id', (req, res) => {
  const index = notes.findIndex(item => item.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Note not found' });
  const deleted = notes.splice(index, 1)[0];
  res.json({ message: 'Note deleted successfully', note: deleted });
});

app.listen(PORT, () => {
  console.log(`Notes App Backend running at http://localhost:${PORT}`);
});
