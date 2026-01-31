const express = require("express");
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root route
app.get("/", (req, res) => {
  res.send("Hello this is your backend");
});

// Get all posts
app.get("/posts", (req, res) => {
  res.json({
    message: "All posts fetched successfully",
    posts: [
      { id: 1, title: "First post", content: "Hello world!" },
      { id: 2, title: "Second post", content: "This is a test." }
    ]
  });
});

// Create a new post
app.post("/posts", (req, res) => {
  const { title, content } = req.body;

  res.status(201).json({
    message: "Post created successfully",
    post: {
      id: Date.now(),
      title,
      content
    }
  });
});

// Update a post
app.put("/posts/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { title, content } = req.body;

  res.json({
    message: `Post with id ${id} updated successfully`,
    post: {
      id,
      title,
      content
    }
  });
});

// Delete a post
app.delete("/posts/:id", (req, res) => {
  const id = parseInt(req.params.id);

  res.json({
    message: `Post with id ${id} deleted successfully`
  });
});

// Start server (ALWAYS LAST)
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
