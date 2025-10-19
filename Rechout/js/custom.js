$(document).ready(function () {

  $("#owl-example").owlCarousel({
    autoPlay: [6000],
    itemsDesktop: [2100, 3],
    itemsDesktopSmall: [1199, 3],
    itemsTablet: [899, 1],
    itemsMobile: [599, 1],
    navigation: true,
    navigationText: ['<span><i class="bi bi-arrow-left-short"></i></span>', '<span><i class="bi bi-arrow-right-short"></i></span>'],
  });
});
$(window).scroll(function () {
  var scroll = $(window).scrollTop();

  if (scroll >= 200) {
    $(".main-top").addClass("darkHeader");
  } else {
    $(".main-top").removeClass("darkHeader");
  }
});


$(function () {
  'use strict'

  $('[data-toggle="offcanvas"]').on('click', function () {
    $('.offcanvas-collapse').toggleClass('open')
  })
})
$(document).ready(function () {
  $(window).scroll(function () {
    if ($(this).scrollTop() > 10) {
      $('#back-to-top').fadeIn();
    } else {
      $('#back-to-top').fadeOut();
    }
  });
  // scroll body to 0px on click
  $('#back-to-top').click(function () {
    $('body,html').animate({
      scrollTop: 0
    }, 400);
    return false;
  });
});