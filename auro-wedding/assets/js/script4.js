// MAIN SLIDER
if ($(".mainSlide").length) {
	const swiper = new Swiper('.swiper', {
		// Optional parameters
		loop: true,

		// If we need pagination
		pagination: {
			el: '.swiper-pagination',
			clickable: true,
		},

		autoplay: {
			delay: 5000,
			disableOnInteraction: false,
		},
		effect: 'fade',
		speed: 1000,

	});
}
