// ==========================================
// PRIME EYE STUDIO - CUSTOM JAVASCRIPT
// Premium Eyewear Business Website
// ==========================================

$(document).ready(function () {

    // ==========================================
    // GLOBAL VARIABLES
    // ==========================================
    let currentSlide = 0;
    const slides = $('.hero-slide');
    const totalSlides = slides.length;
    let autoSlideInterval;

    // ==========================================
    // HERO SLIDER FUNCTIONALITY
    // ==========================================

    // Initialize slider
    function initSlider() {
        showSlide(0);
        startAutoSlide();
    }

    // Show specific slide
    function showSlide(index) {
        slides.removeClass('active');
        $('.indicator').removeClass('active');

        if (index >= totalSlides) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = totalSlides - 1;
        } else {
            currentSlide = index;
        }

        $(slides[currentSlide]).addClass('active');
        $(`.indicator[data-slide="${currentSlide}"]`).addClass('active');
    }

    // Next slide
    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    // Previous slide
    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    // Auto slide
    function startAutoSlide() {
        autoSlideInterval = setInterval(function () {
            nextSlide();
        }, 5000); // Change slide every 5 seconds
    }

    // Stop auto slide
    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }

    // Next button click
    $('#nextSlide').click(function () {
        stopAutoSlide();
        nextSlide();
        startAutoSlide();
    });

    // Previous button click
    $('#prevSlide').click(function () {
        stopAutoSlide();
        prevSlide();
        startAutoSlide();
    });

    // Indicator click
    $('.indicator').click(function () {
        stopAutoSlide();
        const slideIndex = $(this).data('slide');
        showSlide(slideIndex);
        startAutoSlide();
    });

    // Touch/Swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    $('.hero-section').on('touchstart', function (e) {
        touchStartX = e.originalEvent.touches[0].clientX;
    });

    $('.hero-section').on('touchend', function (e) {
        touchEndX = e.originalEvent.changedTouches[0].clientX;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            stopAutoSlide();
            if (diff > 0) {
                nextSlide(); // Swipe left
            } else {
                prevSlide(); // Swipe right
            }
            startAutoSlide();
        }
    }

    // Initialize slider
    initSlider();

    // ==========================================
    // NAVBAR SCROLL EFFECT
    // ==========================================
    $(window).scroll(function () {
        if ($(this).scrollTop() > 50) {
            $('.navbar').addClass('scrolled');
        } else {
            $('.navbar').removeClass('scrolled');
        }
    });

    // ==========================================
    // SMOOTH SCROLLING FOR NAVIGATION LINKS
    // ==========================================
    $('a[href^="#"]').on('click', function (e) {
        const target = $(this.getAttribute('href'));
        if (target.length) {
            e.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 80
            }, 1000, 'swing');

            // Close mobile menu after click
            $('.navbar-collapse').collapse('hide');

            // Update active nav link
            $('.nav-link').removeClass('active');
            $(this).addClass('active');
        }
    });

    // ==========================================
    // ACTIVE NAVIGATION ON SCROLL
    // ==========================================
    $(window).on('scroll', function () {
        const scrollPos = $(document).scrollTop() + 100;

        $('.nav-link').each(function () {
            const currLink = $(this);
            const refElement = $(currLink.attr('href'));

            if (refElement.length &&
                refElement.position().top <= scrollPos &&
                refElement.position().top + refElement.height() > scrollPos) {
                $('.nav-link').removeClass('active');
                currLink.addClass('active');
            }
        });
    });

    // // ==========================================
    // // DARK/LIGHT THEME TOGGLE
    // // ==========================================
    // const themeToggle = $('#themeToggle');
    // const body = $('body');

    // // Check for saved theme preference
    // const currentTheme = localStorage.getItem('theme') || 'light';
    // if (currentTheme === 'dark') {
    //     body.addClass('dark-theme');
    //     themeToggle.html('<i class="fas fa-sun"></i>');
    // }

    // // Theme toggle click
    // themeToggle.click(function () {
    //     body.toggleClass('dark-theme');

    //     if (body.hasClass('dark-theme')) {
    //         localStorage.setItem('theme', 'dark');
    //         $(this).html('<i class="fas fa-sun"></i>');

    //         // Smooth transition effect
    //         $('body').css('transition', 'background-color 0.5s ease, color 0.5s ease');
    //     } else {
    //         localStorage.setItem('theme', 'light');
    //         $(this).html('<i class="fas fa-moon"></i>');
    //     }
    // });

    // ==========================================
    // SCROLL TO TOP BUTTON
    // ==========================================
    const scrollTopBtn = $('#scrollTop');

    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            scrollTopBtn.addClass('show');
        } else {
            scrollTopBtn.removeClass('show');
        }
    });

    scrollTopBtn.click(function () {
        $('html, body').animate({
            scrollTop: 0
        }, 800, 'swing');
        return false;
    });

    // ==========================================
    // PRODUCT HOVER ANIMATIONS
    // ==========================================
    $('.product-card').hover(
        function () {
            $(this).find('.product-image img').css({
                'transform': 'scale(1.15)',
                'transition': 'transform 0.5s ease'
            });
        },
        function () {
            $(this).find('.product-image img').css({
                'transform': 'scale(1)',
                'transition': 'transform 0.5s ease'
            });
        }
    );

    // ==========================================
    // CHECKOUT FUNCTIONALITY - WHATSAPP REDIRECT
    // ==========================================
    $('.checkout-btn').click(function (e) {
        e.preventDefault();
        e.stopPropagation();

        const productName = $(this).data('product');
        const whatsappNumber = '923281371775'; // Your WhatsApp number

        // Create WhatsApp message
        const message = `Hello! I'm interested in purchasing: ${productName}
        
I would like to know more details about this product.

Thank you!`;

        // Encode the message for URL
        const encodedMessage = encodeURIComponent(message);

        // Create WhatsApp URL
        const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

        // Add smooth animation before redirect
        const btn = $(this);
        btn.html('<i class="fas fa-spinner fa-spin"></i> Redirecting...');
        btn.prop('disabled', true);

        setTimeout(function () {
            window.open(whatsappURL, '_blank');
            btn.html('<i class="fas fa-shopping-cart"></i> Checkout');
            btn.prop('disabled', false);
        }, 800);
    });

    // ==========================================
    // SCROLL REVEAL ANIMATIONS
    // ==========================================
    function revealOnScroll() {
        const reveals = $('.reveal');

        reveals.each(function () {
            const windowHeight = $(window).height();
            const elementTop = $(this).offset().top;
            const elementVisible = 150;
            const scrolled = $(window).scrollTop();

            if (scrolled + windowHeight - elementVisible > elementTop) {
                $(this).addClass('active');
            }
        });
    }

    // Add reveal class to elements
    $('.product-card, .review-card, .about-content, .section-header').addClass('reveal');

    // Trigger on scroll and load
    $(window).on('scroll', revealOnScroll);
    revealOnScroll(); // Initial check

    // ==========================================
    // LAZY LOADING IMAGES
    // ==========================================
    $('img').each(function () {
        const img = $(this);
        img.on('load', function () {
            img.addClass('loaded');
        });
    });

    // ==========================================
    // PRODUCT CARD CLICK (MOBILE)
    // ==========================================
    $('.product-card').on('click', function (e) {
        if ($(window).width() < 768 && !$(e.target).is('.checkout-btn')) {
            $(this).toggleClass('mobile-active');
            $(this).find('.product-overlay').toggleClass('show');
        }
    });

    // ==========================================
    // FORM VALIDATION (IF NEEDED)
    // ==========================================
    $('form').submit(function (e) {
        e.preventDefault();
        // Add form validation logic here if needed
    });

    // ==========================================
    // PRELOADER (OPTIONAL)
    // ==========================================
    $(window).on('load', function () {
        // Add fade-in effect to body
        $('body').css('opacity', '0').animate({ opacity: 1 }, 500);

        // Trigger initial animations
        setTimeout(function () {
            $('.hero-title, .hero-subtitle').addClass('animated');
        }, 200);
    });

    // ==========================================
    // COUNTER ANIMATION (FOR STATS IF NEEDED)
    // ==========================================
    function animateCounter(element, start, end, duration) {
        let startTime = null;

        function animation(currentTime) {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            element.text(value);

            if (progress < 1) {
                requestAnimationFrame(animation);
            }
        }

        requestAnimationFrame(animation);
    }

    // ==========================================
    // PARALLAX EFFECT ON HERO SECTION
    // ==========================================
    $(window).scroll(function () {
        const scrolled = $(window).scrollTop();
        $('.hero-content').css('transform', 'translateY(' + (scrolled * 0.3) + 'px)');
    });

    // ==========================================
    // ADD TO FAVORITES (WISHLIST) - OPTIONAL
    // ==========================================
    $('.product-card').each(function () {
        const card = $(this);
        const wishlistBtn = $('<button class="wishlist-btn"><i class="far fa-heart"></i></button>');

        card.find('.product-image').append(wishlistBtn);

        wishlistBtn.click(function (e) {
            e.stopPropagation();
            $(this).find('i').toggleClass('far fas');
            $(this).toggleClass('active');

            // Add haptic feedback effect
            if (navigator.vibrate) {
                navigator.vibrate(50);
            }
        });
    });

    // ==========================================
    // SEARCH FUNCTIONALITY (IF SEARCH BAR ADDED)
    // ==========================================
    $('#searchInput').on('keyup', function () {
        const searchTerm = $(this).val().toLowerCase();

        $('.product-card').each(function () {
            const productName = $(this).find('.product-name').text().toLowerCase();

            if (productName.includes(searchTerm)) {
                $(this).fadeIn();
            } else {
                $(this).fadeOut();
            }
        });
    });

    // ==========================================
    // PRICE FILTER (IF FILTER ADDED)
    // ==========================================
    function filterProducts(minPrice, maxPrice) {
        $('.product-card').each(function () {
            const priceText = $(this).find('.product-price').text();
            const price = parseFloat(priceText.replace('$', ''));

            if (price >= minPrice && price <= maxPrice) {
                $(this).fadeIn();
            } else {
                $(this).fadeOut();
            }
        });
    }

    // ==========================================
    // LOADING STATE FOR BUTTONS
    // ==========================================
    $('.btn').on('click', function () {
        const btn = $(this);
        if (!btn.hasClass('checkout-btn')) {
            btn.addClass('loading');
            setTimeout(function () {
                btn.removeClass('loading');
            }, 1000);
        }
    });

    // ==========================================
    // TOOLTIP INITIALIZATION (BOOTSTRAP)
    // ==========================================
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // ==========================================
    // NAVBAR BACKGROUND ON MOBILE MENU OPEN
    // ==========================================
    $('.navbar-toggler').click(function () {
        $('.navbar').toggleClass('menu-open');
    });

    // ==========================================
    // DISABLE RIGHT CLICK ON IMAGES (OPTIONAL)
    // ==========================================
    // Uncomment if you want to protect images
    // $('img').on('contextmenu', function(e) {
    //     e.preventDefault();
    // });

    // ==========================================
    // KEYBOARD NAVIGATION FOR SLIDER
    // ==========================================
    $(document).keydown(function (e) {
        if (e.key === 'ArrowLeft') {
            stopAutoSlide();
            prevSlide();
            startAutoSlide();
        } else if (e.key === 'ArrowRight') {
            stopAutoSlide();
            nextSlide();
            startAutoSlide();
        }
    });

    // ==========================================
    // PERFORMANCE OPTIMIZATION
    // ==========================================

    // Debounce function for scroll events
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Use debounced scroll
    const debouncedScroll = debounce(function () {
        revealOnScroll();
    }, 50);

    $(window).on('scroll', debouncedScroll);

    // ==========================================
    // ANIMATE NUMBERS ON SCROLL (FOR STATS)
    // ==========================================
    let numbersAnimated = false;

    $(window).scroll(function () {
        if (!numbersAnimated) {
            $('.counter').each(function () {
                const counter = $(this);
                const target = parseInt(counter.data('target'));

                if (isInViewport(counter)) {
                    animateCounter(counter, 0, target, 2000);
                    numbersAnimated = true;
                }
            });
        }
    });

    function isInViewport(element) {
        const elementTop = element.offset().top;
        const elementBottom = elementTop + element.outerHeight();
        const viewportTop = $(window).scrollTop();
        const viewportBottom = viewportTop + $(window).height();

        return elementBottom > viewportTop && elementTop < viewportBottom;
    }

    // ==========================================
    // MOBILE MENU CLOSE ON OUTSIDE CLICK
    // ==========================================
    $(document).click(function (e) {
        if (!$(e.target).closest('.navbar').length) {
            $('.navbar-collapse').collapse('hide');
        }
    });

    // ==========================================
    // ADD LOADING CLASS TO BODY
    // ==========================================
    $('a').on('click', function (e) {
        if ($(this).attr('href') && !$(this).attr('href').startsWith('#')) {
            $('body').addClass('page-loading');
        }
    });

    // ==========================================
    // COOKIE CONSENT (OPTIONAL)
    // ==========================================
    // Uncomment if you want to add cookie consent
    // if (!localStorage.getItem('cookieConsent')) {
    //     // Show cookie banner
    //     $('#cookieBanner').fadeIn();
    // }

    // $('#acceptCookies').click(function() {
    //     localStorage.setItem('cookieConsent', 'true');
    //     $('#cookieBanner').fadeOut();
    // });

    // ==========================================
    // CONSOLE MESSAGE
    // ==========================================
    console.log('%c Prime Eye Studio ', 'background: #0A2A43; color: #D4A017; font-size: 20px; padding: 10px;');
    console.log('%c Premium Eyewear Website | Developed with ❤️ ', 'background: #D4A017; color: #fff; font-size: 14px; padding: 5px;');

}); // End of document ready

// ==========================================
// OUTSIDE DOCUMENT READY
// ==========================================

// Service Worker for PWA (OPTIONAL)
if ('serviceWorker' in navigator) {
    // Uncomment to enable service worker
    // window.addEventListener('load', function() {
    //     navigator.serviceWorker.register('/sw.js');
    // });
}

// ==========================================
// BACK BUTTON PREVENTION (IF NEEDED)
// ==========================================
// Uncomment if you want to prevent back button
// history.pushState(null, null, location.href);
// window.onpopstate = function () {
//     history.go(1);
// };