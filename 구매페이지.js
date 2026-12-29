let gof = document.getElementsByClassName('next-button')[0];
let gos = document.getElementsByClassName('next-p')[0];
let img = document.getElementsByClassName('main-img');
let imgf = img[0];
let imgtwo = document.getElementById('main-img-two');




gof.addEventListener("click", go);


function go() {

    if(imgf.style.display = 'block') {
        imgtwo.style.display = 'block';
        imgf.style.display = 'none';
        gof.style.display = 'none';
        let btn2 = document.getElementsByClassName('next-button2')[0];
        btn2.style.display = 'block';

        btn2.addEventListener('click', gf2);

    function gf2() {
        imgtwo.style.display = 'none';
        imgf.style.display = 'block';
        gof.style.display = 'block';
        btn2.style.display = 'none';
    }

    }



  

   got.addEventListener("click", gosd);

    function gosd() {
        if(imgtwo.style.display = 'block') {
        imgtwo.style.display = 'none';
        }
    }
    
   
}



