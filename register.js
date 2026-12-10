const field = id => document.getElementById(id);
const currentYear = new Date().getFullYear();
field('registration').addEventListener('submit', function(event) {
  event.preventDefault();
  const username = field('username').value.trim();
  const password = field('password').value;
  const confirm = field('confirm').value;
  const year = Number(field('year').value);
  const about = field('about').value.trim();
  const photo = field('photo').files[0];
  const errors = {
    username: username.length < 2 ? 'Минимум 2 символа.' : '',
    password: !password ? 'Введите пароль.' : '',
    confirm: !confirm || password !== confirm ? 'Пароли должны совпадать.' : '',
    year: !Number.isInteger(year) || year < 1900 || currentYear - year <= 18 ? 'Возраст должен быть старше 18 лет.' : '',
    photo: !photo || !photo.type.startsWith('image/') ? 'Выберите изображение.' : '',
    about: about.split(/\s+/).filter(Boolean).length < 30 ? 'Напишите не менее 30 слов.' : ''
  };
  for (const id in errors) {
    field(id + 'Error').textContent = errors[id];
    field(id).classList.toggle('is-invalid', Boolean(errors[id]));
  }
  if (Object.values(errors).some(Boolean)) return;
  const profile = {username, year, about};
  try {
    localStorage.setItem('kazgasaProfile', JSON.stringify(profile));
    alert('Registration successful!');
    this.reset();
  } catch (error) { alert('Profile could not be saved.'); }
});
function showProfile() {
  const output = field('profile');
  output.replaceChildren();
  try {
    const data = localStorage.getItem('kazgasaProfile');
    if (!data) { output.textContent = 'No saved user data was found.'; return; }
    const profile = JSON.parse(data);
    for (const value of ['Username: ' + profile.username, 'Age: ' + (currentYear - profile.year), 'About: ' + profile.about]) {
      const p = document.createElement('p'); p.textContent = value; output.append(p);
    }
  } catch (error) { output.textContent = 'Profile could not be read.'; }
}
function clearProfile() {
  try { localStorage.removeItem('kazgasaProfile'); showProfile(); }
  catch (error) { field('profile').textContent = 'Profile could not be cleared.'; }
}
