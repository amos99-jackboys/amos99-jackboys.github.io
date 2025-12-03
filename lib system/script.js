// Load books dynamically
if (document.getElementById("bookList")) {
  fetch("http://localhost:5000/books")
    .then(res => res.json())
    .then(data => {
      let list = document.getElementById("bookList");
      data.forEach(b => {
        list.innerHTML += <li><b>${b.title}</b> — ${b.author}</li>;
      });
    });
}

// Add book dynamically
function addBook() {
  let title = document.getElementById("title").value;
  let author = document.getElementById("author").value;

  fetch("http://localhost:5000/books", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, author })
  })
  .then(res => res.json())
  .then(() => {
    document.getElementById("msg").innerHTML = 
      <div class='success'>Book added successfully!</div>;
    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
  });
}