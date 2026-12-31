/* Opens the privacy text on the home page when someone arrives at #privacy. */
(function () {
  function openFold() {
    if (location.hash !== '#privacy') return;
    document.querySelector('#privacy details').open = true;
    document.getElementById('privacy').scrollIntoView();
  }
  addEventListener('hashchange', openFold);
  openFold();
})();
