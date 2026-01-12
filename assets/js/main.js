/* main.js */
$(document).ready(function () {
    // 1. Mobile Navigation Toggle
    $('.mobile-toggle').click(function () {
        $('.main-nav').slideToggle();
        var icon = $(this).find('i');
        // Simple text toggle if no icon library, or class toggle
        if ($(this).text().trim() === '☰') {
            $(this).text('✕');
        } else {
            $(this).text('☰');
        }
    });

    // 2. Sticky Header Logic
    var headerOffset = $('.main-header').offset().top;
    $(window).scroll(function () {
        if ($(window).scrollTop() > headerOffset) {
            $('.main-header').addClass('sticky');
        } else {
            $('.main-header').removeClass('sticky');
        }
    });

    // 3. Dropdown Handling for Mobile (Click instead of Hover)
    if ($(window).width() < 992) {
        $('.nav-item.has-dropdown > a').click(function (e) {
            e.preventDefault();
            $(this).next('.dropdown-menu').slideToggle();
        });
    }

    // 4. Handle Active State
    var currentPath = window.location.pathname.split('/').pop();
    if (currentPath == '') currentPath = 'index.html';

    $('.nav-link').each(function () {
        var href = $(this).attr('href');
        if (href === currentPath) {
            $(this).closest('.nav-item').addClass('active');
        }
    });

    // 5. Global Validation Defaults
    if ($.validator) {
        $.validator.setDefaults({
            errorElement: 'label',
            errorClass: 'error',
            highlight: function (element) {
                $(element).addClass('input-error');
            },
            unhighlight: function (element) {
                $(element).removeClass('input-error');
            }
        });
    }

    // 6. Scroll Animations (IntersectionObserver)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Once visible, stop observing
            }
        });
    }, observerOptions);

    // Target elements to animate
    $('.section-title, .card, .hero h1, .hero p, .hero .btn, .footer-col').each(function () {
        $(this).addClass('fade-up'); // Default animation
        observer.observe(this);
    });

    // Specific Staggered Animations if needed
    $('.card').each(function (index) {
        $(this).css('transition-delay', (index * 0.1) + 's');
    });

});

