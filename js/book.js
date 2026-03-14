
(function(){
  function qsParam(name){
    return new URLSearchParams(window.location.search).get(name);
  }

  function createStars(rating){
    const full = Math.floor(rating);
    const half = rating - full >= 0.5;
    let out = '';
    for(let i=0;i<full;i++) out += '★';
    if(half) out += '★';
    while(out.length < 5) out += '☆';
    return out;
  }

  async function loadBook(){
    const container = document.querySelector('.book-detail-content');
    if(!container) return;

    const idParam = qsParam('id');
    if(!idParam){
      container.innerHTML = '<p>Aucun livre sélectionné.</p>';
      return;
    }

    const id = Number(idParam);
    container.innerHTML = '<p>Chargement…</p>';

    try{
      const res = await fetch('data/books.json');
      if(!res.ok) throw new Error('Erreur HTTP '+res.status);
      const books = await res.json();
      const book = books.find(b => Number(b.id) === id);
      if(!book){
        container.innerHTML = '<p>Livre introuvable.</p>';
        return;
      }

      const tpl = document.createElement('div');
      tpl.className = 'book-detail';
      tpl.innerHTML = `
        <div class="row g-4">
          <div class="col-md-4">
            <img src="${book.image}" alt="Couverture de ${book.title}" class="img-fluid" />
          </div>
          <div class="col-md-8">
            <h1 class="book-title">${book.title}</h1>
            <p class="book-author">${book.author}</p>
            <div class="star-rating"><span class="stars">${createStars(book.rating)}</span> <span class="rating-num">${book.rating.toFixed(1)}</span></div>
            <p class="book-genre"><strong>Genre :</strong> ${book.genre}</p>
            <p class="book-description">${book.description}</p>
          </div>
        </div>
      `;

      container.innerHTML = '';
      container.appendChild(tpl);

      // Après affichage du livre, charger et afficher les avis
      loadReviews(id);
      setupReviewForm(id);

    }catch(err){
      container.innerHTML = '<p>Erreur lors du chargement du livre.</p>';
      console.error(err);
    }
  }

  let _reviewsCache = null;

  async function loadReviews(bookId){
    const container = document.getElementById('reviews-section');
    if(!container) return;
    container.innerHTML = '<p class="loading-spinner"><span>Chargement des avis…</span></p>';

    try{
      if(!_reviewsCache){
        const res = await fetch('data/reviews.json');
        if(!res.ok) throw new Error('Erreur HTTP '+res.status);
        _reviewsCache = await res.json();
      }

      const reviews = _reviewsCache.filter(r => Number(r.bookId) === Number(bookId));

      const avg = reviews.length ? (reviews.reduce((s,r)=>s+r.rating,0)/reviews.length) : 0;

      const summary = document.createElement('div');
      summary.className = 'review-summary';
      summary.innerHTML = `
        <div class="avg-rating">${avg ? avg.toFixed(1) : '—'}</div>
        <div><div>${reviews.length} avis</div></div>
      `;

      const list = document.createElement('div');
      list.className = 'review-list';
      if(reviews.length === 0){
        list.innerHTML = '<div class="review-item">Aucun avis pour ce livre.</div>';
      }else{
        reviews.forEach(r => {
          const it = document.createElement('div');
          it.className = 'review-item';
          it.innerHTML = `<div class="user">${r.user}</div><div class="meta">${'★'.repeat(r.rating)} <span class="meta-sep">•</span> ${r.comment}</div>`;
          list.appendChild(it);
        });
      }

      container.innerHTML = '';
      container.appendChild(summary);
      container.appendChild(list);
    }catch(err){
      container.innerHTML = '<p>Erreur lors du chargement des avis.</p>';
      console.error(err);
    }
  }

  function setupReviewForm(bookId){
    const submit = document.getElementById('submit-review');
    const nameInput = document.getElementById('user-name');
    const ratingInput = document.getElementById('user-rating');
    const commentInput = document.getElementById('user-comment');
    const success = document.getElementById('success-alert');
    const starButtons = document.querySelectorAll('.star-selector .star-btn');

    if(!submit || !nameInput || !ratingInput || !commentInput) return;

    // initial hide success
    if(success) success.style.display = 'none';

    starButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const v = Number(btn.dataset.value || 0);
        ratingInput.value = v;
        starButtons.forEach(b => b.classList.toggle('active', Number(b.dataset.value) <= v));
      });
    });

    submit.addEventListener('click', () => {
      const user = nameInput.value.trim();
      const rating = Number(ratingInput.value) || 0;
      const comment = commentInput.value.trim();
      if(!user || !rating || !comment){
        alert('Veuillez renseigner votre nom, votre note et votre commentaire.');
        return;
      }

      const newReview = { bookId: Number(bookId), user, rating, comment };

      // mettre à jour cache et réafficher
      _reviewsCache = _reviewsCache || [];
      _reviewsCache.push(newReview);
      loadReviews(bookId);

      // reset form
      nameInput.value = '';
      ratingInput.value = '0';
      commentInput.value = '';
      starButtons.forEach(b => b.classList.remove('active'));

      if(success){
        success.style.display = 'block';
        setTimeout(()=> success.style.display = 'none', 3500);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', loadBook);
})();
