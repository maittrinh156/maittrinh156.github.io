const bibtexButton = document.getElementById('bibtex-button');
const bibtexCitation = document.getElementById('paper-bibtex');
const bibtexStatus = document.getElementById('bibtex-status');

bibtexButton.addEventListener('click', async () => {
  bibtexCitation.hidden = false;
  bibtexButton.setAttribute('aria-expanded', 'true');
  bibtexStatus.textContent = '';
  try {
    await navigator.clipboard.writeText(bibtexCitation.textContent.trim());
    bibtexStatus.textContent = 'Copied!';
  } catch {
    bibtexStatus.textContent = 'Copy failed';
  }
});
