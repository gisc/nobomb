(function () {
  var chips = document.querySelectorAll('.chip');
  var cards = document.querySelectorAll('.card');
  var count = document.getElementById('count');
  function apply(cat) {
    var shown = 0;
    cards.forEach(function (card) {
      var match = cat === 'all' || card.getAttribute('data-cat') === cat;
      card.hidden = !match;
      if (match) shown++;
    });
    chips.forEach(function (chip) {
      chip.setAttribute('aria-pressed', String(chip.getAttribute('data-cat') === cat));
    });
    if (count) count.textContent = shown + (shown === 1 ? ' paper' : ' papers');
  }
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () { apply(chip.getAttribute('data-cat')); });
  });
})();
(function () {
  var demo = document.getElementById('attn-demo');
  if (!demo) return;
  var btn = demo.querySelector('.target');
  var out = document.getElementById('attn-out');
  btn.addEventListener('click', function () {
    var on = demo.classList.toggle('on');
    btn.setAttribute('aria-pressed', String(on));
    if (out) out.textContent = on ? 'it pays the most attention to cat, some to tired, a little to mat, and almost none to the rest.' : '';
  });
})();
