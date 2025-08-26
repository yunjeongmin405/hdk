$(function () {
    // header
    //상단 헤더 스크롤 할 때 배경 색 변화
    let bcc = $('.pagestart').offset().top
    $(window).resize(function () {
        bcc = $('.pagestart').offset().top
    })
    $(window).scroll(function () {
        let change = $(window).scrollTop() >= bcc
        $('header').toggleClass('bcc', change)
        // gotop 버튼 나타나기
        if ($(window).scrollTop() >= 500) {
            $('.gotop').fadeIn()
        } else (
            $('.gotop').fadeOut()
        )
    })

    //우상단 메뉴 버튼 눌렀을 때 메뉴 슬라이드
    $('.menu-btn').click(function () {
        $('.menu').addClass('hidden')
        $('.bg').css({
            'opacity': '0.3',
            'visibility': 'visible'
        })
        $('body').css({
            'overflow': 'hidden'
        })
    })

    // 슬라이드 메뉴 x버튼 눌렀을 때
    $('.x-btn').click(function () {
        $('.menu').removeClass('hidden')
        $('.bg').css({
            'opacity': '0',
            'visibility': 'hidden'
        })
        $('body').css({
            'overflow': 'auto'
        })
    })

    // arrow-box눌렀을 때 스크롤

    // section1 
    $(window).scroll(function () {
        let change = $(window).scrollTop() >= 1
        // 스크롤하면 화살표 사라지는 효과 
        $('.arrow-box').toggleClass('hidden', change)
        // 스크롤하면 img(logo)가 사라지는 효과
        $('.sec1 img').toggleClass('hidden', change)
    })

    // section4
    // 각 배너 타이틀 클릭 했을 때 효과
    $('.banner>ul>li').click(function (e) {
        if (e.target !== this) {
            return; // 자식 클릭 시 반응x
        }
        //주황색 bcc생성
        $('.banner>ul>li').removeClass('on')
        $(this).addClass('on')
        let idx = $(this).index()
        $('.banner>ul>li>ul').fadeOut()
        $('.banner>ul>li>ul').eq(idx).fadeIn()
    })
    $('.banner>ul>li').eq(0).trigger('click')
    // 다음 배너로 자동 전환되는 설정
    setInterval(function () {
        let current = $('.banner>ul>li.on').index()
        let total = $('.banner>ul>li').length
        // index가 3을 넘으면 0으로 순환
        let next = (current + 1) % total
        $('.banner>ul>li').eq(next).trigger('click')
    }, 2000)

    // gotop 클릭하면 할 일
    $('.gotop').click(function () {
        $('html,body').stop().animate({
            scrollTop: 0
        })
    })

    // 푸터 familysite 클릭하면 할 일
    $('.fRight').click(function () {
        $('.familylist').toggle()
        $('.familybtn .arrow').toggleClass('active')
    })

})


// 모바일 배너 슬라이드
var swiper = new Swiper(".mySwiper", {
    slidesPerView: "auto",
    centeredSlides: true,
    spaceBetween: 20,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },

    // 모바일 배너 이미지에 맞는 텍스트 가져오기
    on: {
        slideChange: function () {
            let currentIndex = swiper.activeIndex;
            $('.mobile-text p').removeClass('on');
            $('.mobile-text p').eq(currentIndex).addClass('on');
        }
    }
})
