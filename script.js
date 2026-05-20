const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');

function openModal(title, desc, image){

  modal.style.display = 'flex';

  modalImg.src = image;
  modalTitle.innerHTML = title;
  modalDesc.innerHTML = desc;
}

function closeModal(){
  modal.style.display = 'none';
}

window.onclick = function(e){

  if(e.target == modal){
    closeModal();
  }

}