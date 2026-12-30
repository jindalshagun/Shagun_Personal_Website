// Phones: each value starts collapsed (title only) and opens on tap.
// Laptops: everything is open and the titles are not clickable.
(function () {
    var mq = window.matchMedia('(max-width: 768px)');
    var items = document.querySelectorAll('.value-item details');

    function apply() {
        items.forEach(function (d) {
            if (mq.matches) d.removeAttribute('open');
            else d.setAttribute('open', '');
        });
    }

    items.forEach(function (d) {
        d.querySelector('summary').addEventListener('click', function (e) {
            if (!mq.matches) e.preventDefault();
        });
    });

    apply();
    if (mq.addEventListener) mq.addEventListener('change', apply);
})();
