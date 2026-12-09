// Opens the "save" dialog; the form with method="dialog" closes it.
const saveButton = document.querySelector('.footer__button');
const saveDialog = document.querySelector('.dialog');

saveButton.addEventListener('click', () => saveDialog.showModal());
