function all() {

    // 1
    function block1() {
        $('.block1').animate({ height: '110px' }, 400);
    }
    setTimeout(block1, 500);

    function block11() {
        $('.block11').animate({ top: '40px', backgroundColor: 'red' }, 400);
    }
    setTimeout(block11, 500);

    function block01() {
        $('.block1').animate({ height: '135px' }, 400);
    }
    setTimeout(block01, 1000);

    function block011() {
        $('.block11').animate({ top: '70px', backgroundColor: 'red' }, 400);
    }
    setTimeout(block011, 1000);


    // 2
    function block2() {
        $('.block2').animate({ height: '120px' }, 400);
    }
    setTimeout(block2, 700);

    function block22() {
        $('.block22').animate({ top: '55px', backgroundColor: 'red' }, 400);
    }
    setTimeout(block22, 700);

    function block02() {
        $('.block2').animate({ height: '145px' }, 400);
    }
    setTimeout(block02, 1200);

    function block022() {
        $('.block22').animate({ top: '80px', backgroundColor: 'red' }, 400);
    }
    setTimeout(block022, 1200);


    // 3
    function block3() {
        $('.block3').animate({ height: '135px' }, 400);
    }
    setTimeout(block3, 1000);

    function block33() {
        $('.block33').animate({ top: '70px', backgroundColor: 'red' }, 400);
    }
    setTimeout(block33, 1000);

    function block03() {
        $('.block3').animate({ height: '160px' }, 400);
    }
    setTimeout(block03, 1400);

    function block033() {
        $('.block33').animate({ top: '95px', backgroundColor: 'red' }, 400);
    }
    setTimeout(block033, 1400);


    // 4
    function block4() {
        $('.block4').animate({ height: '115px' }, 400);
    }
    setTimeout(block4, 1200);

    function block44() {
        $('.block44').animate({ top: '50px', backgroundColor: 'red' }, 400);
    }
    setTimeout(block44, 1200);

    function block04() {
        $('.block4').animate({ height: '140px' }, 400);
    }
    setTimeout(block04, 1600);

    function block044() {
        $('.block44').animate({ top: '75px', backgroundColor: 'red' }, 400);
    }
    setTimeout(block044, 1600);

        function thumb() {
        $('.thumb').animate({ height: '60px',
            top: '20px',
            width: '2%'
         }, 400);
    }
    setTimeout(thumb, 1500);

    
        function thumb1() {
        $('.thumb').animate({ height: '60px',
            top: '30px',
            width: '3%'
         }, 400);
    }
    setTimeout(thumb1, 1900);

}


setInterval(all, 2000);

all();