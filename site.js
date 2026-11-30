document.getElementById('ano').textContent = new Date().getFullYear();

const lb = document.getElementById('lb');
const lbImg = lb.querySelector('img');
const lbTxt = lb.querySelector('p');

function abrir(img) {
  lbImg.src = img.src;
  lbImg.alt = img.alt;
  lbTxt.textContent = img.dataset.leg || img.alt;
  lb.hidden = false;
}
function fechar() { lb.hidden = true; lbImg.src = ''; }

document.addEventListener('click', (e) => {
  const img = e.target.closest('.galeria img');
  if (img) return abrir(img);
  if (!lb.hidden && (e.target === lb || e.target.classList.contains('fechar'))) fechar();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fechar(); });
