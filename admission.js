 (async () => {
  const root = document.querySelector('#admission');
  if (!root) return;

  try {
    const base = 'https://www.gstatic.com/firebasejs/11.10.0/';
    const { initializeApp } = await import(base + 'firebase-app.js');
    const A = await import(base + 'firebase-auth.js');
    const F = await import(base + 'firebase-firestore.js');

    const app = initializeApp({
      apiKey: "AIzaSyDo32OVTxEqMF4ss74a1Gej7nQjAu-h9sw",
      authDomain: "kazgasa-leader.firebaseapp.com",
      projectId: "kazgasa-leader",
      storageBucket: "kazgasa-leader.firebasestorage.app",
      messagingSenderId: "871981963453",
      appId: "1:871981963453:web:ed87842cd73638b1ad7fd4"
    });

    const auth = A.getAuth(app);
    const db = F.getFirestore(app);
    const clubs = [
      'Media Club',
      'Architecture & Design Club',
      'KazGASA Sport',
      'Debate Club',
      'Music & Jam',
      'Volunteer Club'
    ];

    const esc = s => String(s ?? '').replace(/[&<>"']/g,
      c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

    const opts = clubs.map(c =>
      `<option>${esc(c)}</option>`).join('');

    let unsubscribe = () => {};

    function error(e) {
      alert('Қате: ' + e.message);
    }

    function bind(id, fn) {
      root.querySelector(id).onsubmit = async e => {
        e.preventDefault();
        try {
          await fn(new FormData(e.target));
        } catch (err) {
          error(err);
        }
      };
    }

    A.onAuthStateChanged(auth, async user => {
      unsubscribe();

      try {
        root.innerHTML = '<h1>Клубқа қабылдау</h1>';

        if (!user) {
          root.innerHTML += `
          <form id="signup" class="card card-body mb-3">
            <h2>Тіркелу</h2>
            <input name="email" type="email" class="form-control mb-2" placeholder="Email" required>
            <input name="password" type="password" minlength="8" class="form-control mb-2" placeholder="Құпиясөз" required>
            <button class="btn btn-danger">Тіркелу</button>
          </form>
          <form id="login" class="card card-body">
            <h2>Аккаунтқа кіру</h2>
            <input name="email" type="email" class="form-control mb-2" placeholder="Email" required>
            <input name="password" type="password" class="form-control mb-2" placeholder="Құпиясөз" required>
            <button class="btn btn-primary">Кіру</button>
          </form>`;

          bind('#signup', f =>
            A.createUserWithEmailAndPassword(auth, f.get('email'), f.get('password')));

          bind('#login', f =>
            A.signInWithEmailAndPassword(auth, f.get('email'), f.get('password')));

          return;
        }

        root.innerHTML += '<button id="logout" class="btn btn-outline-secondary mb-3">Шығу</button>';
        root.querySelector('#logout').onclick = () => A.signOut(auth);

        const profileRef = F.doc(db, 'profiles', user.uid);
        const profile = await F.getDoc(profileRef);

        if (!profile.exists()) {
          root.innerHTML += `
          <form id="profile" class="card card-body">
            <h2>Профиль</h2>
            <input name="name" maxlength="60" class="form-control mb-2" placeholder="Атыңыз немесе бүркеншік ат" required>
            <button class="btn btn-primary">Сақтау</button>
          </form>`;

          bind('#profile', async f => {
            const name = f.get('name').trim();
            if (!name) return;
            await F.setDoc(profileRef, {name});
            location.reload();
          });
          return;
        }

        const name = profile.data().name;
        const leader = await F.getDoc(F.doc(db, 'leaders', user.uid));
        const club = leader.exists() ? leader.data().club : null;

        root.innerHTML += `<h2>${esc(name)}</h2>
          <p>${club ? 'Лидер: ' + esc(club) : 'Студент'}</p>`;

        if (!club) {
          root.innerHTML += `
          <form id="apply" class="card card-body mb-3">
            <h3>Клубқа өтініш</h3>
            <select name="club" class="form-select mb-2">${opts}</select>
            <textarea name="resume" maxlength="2000" class="form-control mb-2" placeholder="Қызығушылықтарыңыз бен дағдыларыңыз. Жеке құпия деректерді жазбаңыз." required></textarea>
            <button class="btn btn-danger">Өтініш жіберу</button>
          </form>`;

          bind('#apply', async f => {
            await F.addDoc(F.collection(db, 'applications'), {
              student: user.uid,
              name,
              club: f.get('club'),
              resume: f.get('resume').trim(),
              status: 'Күтуде',
              reply: '',
              createdAt: F.serverTimestamp()
            });
            root.querySelector('#apply').reset();
            alert('Өтініш жіберілді!');
          });
        }

        root.insertAdjacentHTML('beforeend',
          `<h3>${club ? 'Келген өтініштер' : 'Менің өтініштерім'}</h3><div id="applications"></div>`);

        const q = F.query(
          F.collection(db, 'applications'),
          F.where(club ? 'club' : 'student', '==', club || user.uid)
        );

        unsubscribe = F.onSnapshot(q, snapshot => {
          const list = root.querySelector('#applications');
          if (!list) return;
          list.innerHTML = '';

          if (snapshot.empty) {
            list.textContent = 'Әзірге өтініш жоқ.';
          }

          snapshot.forEach(doc => {
            const a = doc.data();
            const card = document.createElement('article');
            card.className = 'card card-body mb-3';
            card.innerHTML = `
              <h4>${esc(a.name)} — ${esc(a.club)}</h4>
              <p>${esc(a.resume)}</p>
              <p>Мәртебе: <b>${esc(a.status)}</b></p>
              <p>Жауап: ${esc(a.reply || 'Әзірге жоқ')}</p>`;

            if (club) {
              card.insertAdjacentHTML('beforeend', `
                <form>
                  <textarea name="reply" maxlength="1000" class="form-control mb-2">${esc(a.reply)}</textarea>
                  <select name="status" class="form-select mb-2">
                    ${['Күтуде','Қабылданды','Бас тартылды'].map(s =>
                    `<option ${s === a.status ? 'selected' : ''}>${s}</option>`).join('')}
                  </select>
                  <button class="btn btn-primary">Жауапты сақтау</button>
                </form>`);

              card.querySelector('form').onsubmit = async e => {
                e.preventDefault();
                const f = new FormData(e.target);
                try {
                  await F.updateDoc(doc.ref, {
                    reply: f.get('reply'),
                    status: f.get('status')
                  });
                } catch (err) {
                  error(err);
                }
              };
            }

            list.append(card);
          });
        }, error);

      } catch (e) {
        error(e);
      }
    });

  } catch (e) {
    root.textContent = 'Firebase қосылу қатесі: ' + e.message;
  }
})();

