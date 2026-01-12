const countDownform = document.getElementById('countDownForm');
const inputContainer = document.getElementById('input-container');
const dateEl = document.getElementById('date-picker');
const countDownEl = document.getElementById('countdown');

const countdownTitleEl = document.getElementById('countdown-title');
const countdownButtonEl = document.getElementById('countdown-button');
const timeEl = document.querySelectorAll('span'); //Array

const completeEl = document.getElementById('complete'); 
const completeInfoEl = document.getElementById('complete-info');
const completebuttonEl = document.getElementById('complete-button');


//ตัวแปรควบคุมการทำงาน

let countDownTitle='';
let countdownDate='';

let countDownValue=Date; //วันที่เลือกจากฟอร์ม
let countdownActive;//ตัวนับเวลา
let saveCountDown;//เก็บข้อมูลหัวข้อและวันแจ้งเตือน (Object)

//ตัวแปรแปลงหน่วยเวลา
const secound = 1000;
const minute = secound*60;
const hour = minute*60;
const day = hour*24;

countDownform.addEventListener('submit',updateCountDown);

function updateCountDown(e){
    e.preventDefault(); //ทำให้หน้าเว็บไม่ refresh เพราะเราใช้ <form> และกดปุ่ ม submit
    countDownTitle = e.target[0].value; //ดึง input1 ที่ user ใช้มาไว้ในตัวแปร countDownTitle
    countdownDate = e.target[1].value; ////ดึง input2 ที่ user ใช้มาไว้ในตัวแปร countdownDate
    
    if(countDownTitle === "" || countdownDate === ""){ //ถ้าไม้ใส่ข้อมูล
        alert ("โปรดกรอกข้อมูล"); // ถ้าให้ข้อมูลครบ

    }else{
        saveCountDown = {title:countDownTitle,date:countdownDate};
        localStorage.setItem("countDown",JSON.stringify(saveCountDown)); //ฝังเข้าไปอยู่ใน Localstorage ในเว็บ โดยให้ key = countDown
        countDownValue = new Date(countdownDate).getTime();//เวลาที่ตั้งไว้
        setUpTime();
    }
}
//countdownDate           // "2026-01-15" (string)
//↓
//new Date(countdownDate) // Date Object
//↓
//.getTime()              // ตัวเลขเวลา (ms)
//↓
//countDownValue          // เอาไปคำนวณได้

function setUpTime (){
    countdownActive = setInterval(()=>{
        //ตั้งเวลาเอาไว้ - ปัจจุบัน
        const now = new Date().getTime(); //เวลาปัจจุบัน
        const distance = countDownValue - now; // เอาเวลาที่ตั้ง - เวลาปัจจุบัน
        const days = Math.floor(distance/day); 
        const hours = Math.floor((distance%day)/hour);//"%" = เอาเศษ
        const minutes = Math.floor((distance%hour)/minute);
        const secounds = Math.floor((distance%minute)/secound);
        inputContainer.hidden = true;

        if(distance < 0){
            //หมดเวลา
            countDownEl.hidden=true;
            completeEl.hidden=false
            completeInfoEl.textContent = `${countDownTitle} ${countdownDate}`;

            clearInterval(countdownActive);
        }else{
            countdownTitleEl.textContent = `${countDownTitle}`
            //นับถอยหลังเรื่อยๆ
            timeEl[0].textContent=`${days}`;
            timeEl[1].textContent=`${hours}`;
            timeEl[2].textContent=`${minutes}`;
            timeEl[3].textContent=`${secounds}`;
            countDownEl.hidden = false;
        }
    },1000);
}

function callDatainStore(){
    if(localStorage.getItem("countDown")){
        inputContainer.hidden=true;
        saveCountDown=JSON.parse(localStorage.getItem("countDown"));
        countDownTitle=saveCountDown.title;
        countdownDate=saveCountDown.date;
        countDownValue=new Date(countdownDate).getTime();
        setUpTime();
    }
}

function reset(){
    localStorage.removeItem("countDown");
    countDownEl.hidden=true;
    completeEl.hidden=true;
    inputContainer.hidden=false;
    clearInterval(countdownActive);
    countDownTitle='';
    countdownDate='';
}
callDatainStore();

countdownButtonEl.addEventListener('click',reset);
completeEl.addEventListener('click',reset);
