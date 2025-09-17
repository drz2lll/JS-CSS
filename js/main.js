$(document).scroll(function(){
    if($(document).width()  < 1024)
        return false;

    if($(document),scrollTop() > $('.full-page').height() / 2)
        $("header").addClass("fixed");
    else
        $("header").removeClass("fixed");
});

$(".up-btn").on("click", function()  {
    $("html, body").animate({
        scrollTop:0
    }, 1500);
});

$("#show-menu").on("click", function() {
    $("#hidden-menu").animate({
        "right": 0
    }, 500);
});

$("#hidden-menu .close").on("click", function() {
    $("#hidden-menu").animate({
        "right": "-300px"
    }, 200);
});

$(document).ready(function() {
  $(".slider").slick({
    dots: true,                     
    arrows: true,                   
    prevArrow: '<div class="arrow-prev"><i class="fas fa-chevron-left"></i></div>',
    nextArrow: '<div class="arrow-next"><i class="fas fa-chevron-right"></i></div>',
    infinite: true,                 
    speed: 700,                      
    slidesToShow: 3,                 
    slidesToScroll: 1,               
    centerMode: true,                
    centerPadding: '0px',            
    autoplay: true,                  
    autoplaySpeed: 3000,             
    pauseOnHover: true,              
    focusOnSelect: true,             
    responsive: [                    
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 600, settings: { slidesToShow: 1 } }
    ]
  });
});