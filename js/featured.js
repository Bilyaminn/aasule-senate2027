(() => {
  const source = document.querySelector('.projects-grid'), target = document.getElementById('featuredGrid');
  if (!source || !target) return;
  const render = () => {
    const all = [...source.querySelectorAll('.project-card:not([data-deleted])')];
    const cards = ['Avatar Lithium', 'Mararaba Twin', 'Gudi Cassava', 'Akwanga Flyover', 'University of Public Relations', 'State Secretariat']
      .map(name => all.find(card => card.querySelector('h3')?.textContent.includes(name))).filter(Boolean);
    target.replaceChildren(...cards.map(card => {
      const item = document.createElement('a');
      item.className = 'featured-card';
      item.href = 'project-dashboard.html';
      const img = card.querySelector('.project-photo img');
      if (img) { const copy = new Image(); copy.src = img.getAttribute('src'); copy.alt = img.alt; item.append(copy); }
      for (const [tag, sel] of [['h3', 'h3'], ['p', '.project-meta']]) {
        const el = document.createElement(tag);
        el.textContent = card.querySelector(sel)?.textContent.trim() || '';
        item.append(el);
      }
      return item;
    }));
  };
  render();
  new MutationObserver(render).observe(source, {childList: true, subtree: true, attributes: true, attributeFilter: ['data-deleted', 'src']});
})();
