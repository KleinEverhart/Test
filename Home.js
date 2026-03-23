function animation1(){
    const ani = document.getElementById('ani1')


}



document.getElementById('scrollButton').addEventListener('click', () => {
    const target = document.getElementById('target');
    const targetPosition = target.offsetTop;

    gsap.to(window, {
      scrollTo: targetPosition,
      duration: 2, // Thời gian cuộn (giây)
      ease: "power1.inOut" // Easing mượt
    });
  });

  

  document.getElementById('scrollButton1').addEventListener('click',() => {

    gsap.to(window,{
        scrollTo:0,
        duration:2,
        ease:'power1.inout' 
    });
  });
  
  


const listimgs=document.querySelector('.list-imgs');
const imgs=document.getElementsByTagName('img');
let i =0;
setInterval(() => {
    if ( i == imgs.length-1){
        i =0
        let width= imgs[0].offsetWidth; 
        listimgs.style.transform =`translateX(${width *-1*i}px)`;
        console.log(i)
        
    }
    else {
   i++
    let width= imgs[0].offsetWidth;
    listimgs.style.transform =`translateX(${width *-1*i}px)`;
    console.log(i)
    }
},3000)


