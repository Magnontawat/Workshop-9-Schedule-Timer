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
    e.preventDefault(); //ทำให้หน้าเว็บไม่ refresh เพราะเราใช้ <form> และกดปุ่ม submit
    countDownTitle = e.target[0].value;
    countdownDate = e.target[1].value;

    if(countDownTitle === ""){ //ถ้าไม้ใส่ข้อมูล
        alert ("โปรดกรอกข้อมูล"); // ถ้าให้ข้อมูลครบ
    }else{
        saveCountDown = {title:countDownTitle,date:countdownDate};
        localStorage.setItem("countDown",JSON.stringify(saveCountDown));
        countDownValue=new Date(countdownDate).getTime();//เวลาที่ตั้งไว้
    }
}