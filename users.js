async function loadUsers() {
  const status = document.getElementById('status');
  const list = document.getElementById('users');
  list.replaceChildren();
  status.textContent = 'Loading users...';
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) throw new Error('Users could not be loaded');
    const users = await response.json();
    for (const user of users) {
      const col = document.createElement('div'); col.className = 'col';
      const card = document.createElement('div'); card.className = 'card card-body h-100 shadow-sm';
      const name = document.createElement('h2'); name.className = 'h5'; name.textContent = user.name;
      card.append(name);
      for (const value of ['Username: ' + user.username, 'Email: ' + user.email]) {
        const p = document.createElement('p'); p.textContent = value; card.append(p);
      }
      col.append(card); list.append(col);
    }
    status.textContent = '';
  } catch (error) { status.textContent = 'Users could not be loaded. Check your connection.'; }
}
