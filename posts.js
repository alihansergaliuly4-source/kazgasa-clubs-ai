let currentPost = null;
const status = document.getElementById('postStatus');
const output = document.getElementById('post');
function displayPost(post) {
  currentPost = post;
  output.replaceChildren();
  const id = document.createElement('p'); id.textContent = 'Post ID: ' + post.id;
  const title = document.createElement('h2'); title.className = 'h4'; title.textContent = post.title;
  const body = document.createElement('p'); body.textContent = post.body;
  output.append(id, title, body);
  document.getElementById('save').disabled = false;
}
async function findPost() {
  const value = document.getElementById('postId').value.trim();
  currentPost = null; output.replaceChildren(); document.getElementById('save').disabled = true;
  if (!value) { status.textContent = 'Enter a post ID.'; return; }
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1 || id > 100) { status.textContent = 'Post ID must be an integer from 1 to 100.'; return; }
  status.textContent = 'Loading post...';
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/' + id);
    if (!response.ok) {
      if (response.status === 404) throw new Error('Post does not exist.');
      throw new Error('Post could not be loaded');
    }
    const post = await response.json();
    if (!post.id) throw new Error('Post does not exist.');
    displayPost(post); status.textContent = '';
  } catch (error) { status.textContent = error.message + ' Check the ID or internet connection.'; }
}
function savePost() {
  if (!currentPost) return;
  try { localStorage.setItem('kazgasaPost', JSON.stringify(currentPost)); status.textContent = 'Post saved.'; }
  catch (error) { status.textContent = 'Post could not be saved.'; }
}
function showSavedPost() {
  try {
    const data = localStorage.getItem('kazgasaPost');
    if (!data) { status.textContent = 'No saved post was found.'; return; }
    displayPost(JSON.parse(data)); status.textContent = 'Saved post';
  } catch (error) { status.textContent = 'Saved post could not be read.'; }
}
