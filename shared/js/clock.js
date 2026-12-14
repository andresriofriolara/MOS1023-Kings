// shared/js/clock.js — on-slide minute clock for King's decks.
// Self-contained: creates its own .kings-clock element, so a deck only needs
// <script src="../../shared/js/clock.js"></script> after Reveal is loaded.
(function(){
  let el = document.querySelector('.kings-clock');
  if (!el) {
    el = document.createElement('div');
    el.className = 'kings-clock';
    el.setAttribute('aria-hidden', 'true');
    document.body.appendChild(el);
  }

  const fmt = new Intl.DateTimeFormat(undefined, {
    hour: '2-digit',
    minute: '2-digit'
  });

  function render(){
    el.textContent = fmt.format(new Date());
  }

  function scheduleNextTick(){
    const msToNextMinute = 60000 - (Date.now() % 60000);
    setTimeout(() => {
      render();
      scheduleNextTick();
    }, msToNextMinute + 5); // small buffer
  }

  render();            // initial paint
  scheduleNextTick();  // update on the minute
})();
