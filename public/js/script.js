$(function($){
   
});

$(document).ready(function(){
    var maxVisible = 3;


    $('.header__burger').click(function(event){
        $('.header').toggleClass('header-open');
        $('body').toggleClass('lock');
    });

    // Функция при нажатии ссылки в меню
    $('.header__navigation nav a').click(function(event) {
        $('.header').removeClass('header-open');
        $('body').removeClass('lock');
    });

    // Функция при нажатии на загаловок в мобильном устройстве
    $('.object__choose__header').click(function(event) {
        $('.object__choose__body').toggleClass('hide');
    })

    // Функция фильтриации карточек
    function filterCards(){
        var selectedGroup = $('.object__choose__layer input:checked').val();
        var countElements = 0;

        $('.object__choose__header p').text(selectedGroup);

        $('.object__choose__body').addClass('hide');

        $('li:has(.card)').each(function(){
            var cardGroup = $(this).data('group');
            var isMatchGroup = selectedGroup === cardGroup;

            countElements += (isMatchGroup ? 1 : 0);

            // Показываем только тогда когда не превышает максимально
            //   возможное кол-во карточек и если оно принадлежит нужной группе
            var shouldShow = (countElements <= maxVisible) && isMatchGroup;

            $(this).toggle(shouldShow);
        });

        // Кнопку показываем только тогда, когда её показывать нужно
        // (когда все те что возможно показать меньше максимально показанным)
        if (countElements > maxVisible){
            $('.more').show();
        }
        else{
            $('.more').hide();
        }
    }

    // Событие при выборе позиции фильтра
    $('.object__choose__layer input').change(function(){
        maxVisible = 3;
        filterCards();
    });

    // Событие при нажатии на кнопку "Просмотреть еще"
    $('.more').click(function(){
        maxVisible += 3;
        filterCards();
    });

    $('.card button').click(function(){
        $('.popup-background').fadeIn();
        $('.popup1').fadeIn();
        $('body').addClass('lock');
    });

    $('.popup__exit').click(function(){
        $('.popup').fadeOut();
        $('.popup-background').fadeOut();
        $('body').removeClass('lock');
    });


    //Аккоредеон
    $('.faq__layer details').attr('open', true).each(function() {
        const $summary = $(this).find('summary'); // Find the summary inside each <details>

        $summary.nextAll().wrapAll('<div class="con"></div>').parent().hide(); 
        // Wrap all content after summary in a hidden div

        $summary.on('click', function(e) {
            e.preventDefault(); // Prevent default toggle
            $(this).next('.con').slideToggle(); // Toggle current content

            $(this).parent().siblings().find('.con').slideUp(); 

        });
    });

    $(".input-phone").inputmask("+7 (999) 999-99-99");

    // Фильтрация при запуске сайта
    filterCards();
    $('.popup-background').fadeOut(0);
})