const express = require("express");
const app = express();
const port = 3030;
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const methodOverride = require("method-override");
app.use(methodOverride("_method"));


app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

let posts = [
  { username: "rahul", post: "I hate coding", id: "1a" },
  { username: "yshoe", post: "I bought my new birthday dress", id: uuidv4() },
  { username: "shallwe", post: "Hard work is the gateway to success", id: uuidv4() },
];

app.get("/posts", (req, res) => {
  res.render("index", { posts });
});

app.get("/posts/new", (req, res) => {
  res.render("form.ejs");
});

app.post("/posts", (req, res) => {
  const { username, content } = req.body;

  
  const newPost = {
    id: uuidv4(),
    username,
    post: content,
  };

  posts.push(newPost);
  console.log("New Post Added:", newPost); 
  res.redirect("/posts");
});

app.get("/posts/:id/edit", (req, res) => {
  const { id } = req.params;
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.send("Post not found");
  }

  res.render("edit.ejs", { post });
});

app.get("/posts/:id", (req, res) => {
  const { id } = req.params;
  const post = posts.find((p) => p.id === id);

  if (post) {
    res.render("show", { post });
  } else {
    res.send("Post not found");
  }
});

app.delete("/posts/:id", (req, res) => {
  const { id } = req.params;
  posts = posts.filter((p) => p.id !== id);
  console.log("Deleted post:", id);
  res.redirect("/posts");
});


app.listen(port, () => {
  console.log(`App is running on http://localhost:${port}`);
});
