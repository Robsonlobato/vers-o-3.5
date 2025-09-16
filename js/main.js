
document.addEventListener('DOMContentLoaded', function(){
  // Smooth scroll for anchors
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href.length>1){ e.preventDefault(); document.querySelector(href).scrollIntoView({behavior:'smooth'}); }
    });
  });

  // Gallery modal
  const modal = document.createElement('div');
  modal.id = 'img-modal';
  modal.style = 'position:fixed;inset:0;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,0.6);z-index:200';
  modal.innerHTML = '<div style="position:relative;max-width:90%;max-height:90%"><button id="close-modal" style="position:absolute;right:-18px;top:-18px;background:#fff;border-radius:50%;width:44px;height:44px;border:0;cursor:pointer">✕</button><img id="modal-img" src="" style="max-width:100%;max-height:80vh;border-radius:12px"></div>';
  document.body.appendChild(modal);
  document.querySelectorAll('.gallery img').forEach(img=> img.addEventListener('click', ()=>{ document.getElementById('modal-img').src = img.src; modal.style.display='flex'; }));
  document.getElementById('close-modal')?.addEventListener('click', ()=> modal.style.display='none');
  modal.addEventListener('click', (e)=>{ if(e.target===modal) modal.style.display='none'; });

  // FAQ toggle
  document.querySelectorAll('.faq-question').forEach(q=> q.addEventListener('click', ()=>{
    const a = q.nextElementSibling;
    a.style.display = a.style.display === 'block' ? 'none' : 'block';
  }));
});
