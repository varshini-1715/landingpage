// Placeholder for any future interaction.
document.querySelectorAll('.box').forEach(box => {
  box.addEventListener('click', () => {
    alert('Clicked ' + box.innerText);
  });
});
