/* CONTACT PAGE JS */
function handleForm(e){
  e.preventDefault();
  const name = document.getElementById('cName')?.value;
  const phone = document.getElementById('cPhone')?.value;
  const service = document.getElementById('cService')?.value;
  if(!name || !phone || !service){ alert('Please fill in your name, phone and service required.'); return; }
  document.getElementById('contactForm').style.display = 'none';
  document.getElementById('formSuccess').classList.add('show');
}
window.handleForm = handleForm;
