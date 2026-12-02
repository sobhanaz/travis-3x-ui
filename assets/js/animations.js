/*<!-- <meta name="subject" content="Travis">
<meta name="copyright" content="sobhanaz">
<meta name="author" content="sobhanaz">
<meta name="designer" content="sobhanaz">
<meta name="owner" content="sobhanaz">
*/


$(document).ready(function () {

    $('.who-we-are-section .counter').each(function () {
        $(this).prop('Counter', 0).animate({
            Counter: $(this).text()
        }, {
            duration: 4000,
            easing: 'swing',
            step: function (now) {
                $(this).text(Math.ceil(now));
            }
        });
    });

});

