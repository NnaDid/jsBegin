const thirdBtn = document.querySelector('.third');

thirdBtn.onclick = function(evt) {
    alert('Clicked third button!');
    // this.disabled = true; 
    // this.classList.add('disabled');
    evt.target.disabled = true;
    evt.target.classList.add('disabled');
};