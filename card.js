// Card component factory
// Usage: Card({title, price, features}) -> HTMLElement
function Card({title = '', price = '', features = []} = {}){
  const el = document.createElement('article');
  el.className = 'pricing';

  const h = document.createElement('h2');
  h.className = 'title';
  h.textContent = title;
  el.appendChild(h);

  const p = document.createElement('p');
  p.className = 'price';
  p.textContent = price;
  el.appendChild(p);

  const ul = document.createElement('ul');
  ul.className = 'features';
  features.forEach(f => {
    const li = document.createElement('li');
    li.textContent = f;
    ul.appendChild(li);
  });
  el.appendChild(ul);

  const btn = document.createElement('button');
  btn.className = 'btn';
  btn.type = 'button';
  btn.textContent = "Démarrer l'essai";
  el.appendChild(btn);

  return el;
}

// Helper to mount an array of card data into a container
function mountCards(container, cards){
  if (typeof container === 'string') container = document.querySelector(container);
  if (!container) throw new Error('Container not found');
  container.innerHTML = '';
  cards.forEach(c => container.appendChild(Card(c)));
}

// Expose to global for simple usage
window.Card = Card;
window.mountCards = mountCards;
