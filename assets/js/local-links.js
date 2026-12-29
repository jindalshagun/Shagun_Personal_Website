// When a page is opened straight from disk (file://), browsers can't open a
// folder link like ../about/ - point it at that folder's index.html instead.
// On the real website this does nothing.
if (location.protocol === 'file:') {
    document.querySelectorAll('a[href$="/"]').forEach(function (a) {
        a.setAttribute('href', a.getAttribute('href') + 'index.html');
    });
}
