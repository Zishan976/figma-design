const allPagesCheckbox = document.getElementById('allPages');
const pageCheckboxes = document.querySelectorAll('.page');
const doneBtn = document.getElementById('doneBtn');

allPagesCheckbox.addEventListener('change', () => {
    pageCheckboxes.forEach(cb => cb.checked = allPagesCheckbox.checked);
});

pageCheckboxes.forEach(cb => {
    cb.addEventListener('change', () => {
        const allChecked = Array.from(pageCheckboxes).every(cb => cb.checked);
        allPagesCheckbox.checked = allChecked;
    });
});

doneBtn.addEventListener('click', () => {
    const selected = Array.from(pageCheckboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value);
    alert("Selected pages: " + (selected.length ? selected.join(', ') : "None"));
    console.log("Selected pages:", selected);
});
