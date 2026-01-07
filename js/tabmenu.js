$(function () {
    $('.tabtitle li').click(function () {
        $('.tabtitle li').removeClass('on')
        $(this).addClass('on')

        let idx = $(this).index()
        console.log(idx)
        $('.tabcontent > *').hide()
        $('.tabcontent >*').eq(idx).show()
    })
    $('.tabtitle li').eq(0).trigger('click')

    $(window).scroll(function () {
        if ($(window).scrollTop() >= 700) {
            $('.go-top').fadeIn()
        } else {
            $('.go-top').fadeOut()
        }
    })
    $('.go-top').mouseenter(function (e) {
        e.preventDefault()
        $('html, body').animate({
            scrollTop: 0
        }, 700)
    })

let menuTimer;

$('.hamburger, .sub-menu').mouseenter(function () {
    clearTimeout(menuTimer); // 마우스가 들어오면 닫기 예약 취소
    $('.sub-menu').stop().slideDown();
});

$('.hamburger, .sub-menu').mouseleave(function () {
    // 마우스가 나가면 0.1초 뒤에 닫기 (이 사이에 메뉴로 진입하면 취소됨)
    menuTimer = setTimeout(function() {
        $('.sub-menu').stop().slideUp();
    }, 100); 
});

    $(document).ready(function () {

        const $globalSelect = $('.global-select');
        const $globalBtn = $globalSelect.find('h5');

        // 버튼 클릭
        $globalBtn.on('click', function (e) {
            e.stopPropagation();           
            $globalSelect.toggleClass('active'); 
        });

        // 바깥 클릭 시 닫기
        $(document).on('click', function () {
            $globalSelect.removeClass('active');
        });
    });

    $globalBtn.on('click', function (e) {
        e.stopPropagation();
        $globalSelect.toggleClass('active');
    });
})

