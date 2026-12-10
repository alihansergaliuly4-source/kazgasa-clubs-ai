function logTags() {
  document.querySelectorAll('*').forEach(tag => console.log(tag.tagName, tag.innerHTML));
}
const content = document.getElementById('aboutContent');
const original = content.innerHTML;
let updated = false;
let styled = false;
function updateContent() {
  updated = !updated;
  content.innerHTML = updated ? `<div class="row g-4 align-items-center"><div class="col-lg-6"><h1>Открой новые возможности</h1><p>Присоединяйся к студенческим проектам, развивай навыки и находи единомышленников.</p><a class="btn btn-danger" href="events.html">Ближайшие события</a></div><div class="col-lg-6"><img class="img-fluid rounded-4" alt="Командная работа" src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=75"></div></div><div class="card card-body mt-4"><h2 class="h4">Твоя студенческая история</h2><p>Начни с регистрации и выбери клуб по интересам.</p><a href="register.html">Создать профиль</a></div>` : original;
  styled = false; applyStyle();
}
function applyStyle() {
  content.style.fontFamily = styled ? 'Georgia, serif' : '';
  content.style.color = styled ? '#7b1830' : '';
  const img = content.querySelector('img');
  if (!img.dataset.original) img.dataset.original = img.src;
  img.src = styled ? 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80' : img.dataset.original;
}
function changeStyle() { styled = !styled; applyStyle(); }
logTags();
