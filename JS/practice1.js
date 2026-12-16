// 01 Object 변수 선언
let me = {
    name: '오유림',
    age: 25,
    hobby: '게임',
    introduce: function () {return '안녕하세요.'; },
}

console.log(me);
console.log(me.name);
console.log(me.age);
console.log(me.hobby);
console.log(me.introduce());



// typeof 사용
console.log(`"${typeof 1}" isn't "${typeof 'a'}" data type.`);
console.log(`typeof를 배열(array)이나 null에 사용하면, "${typeof []}" 결과를 얻을 수 있습니다.`);



// 명시적 변환
let mathScore = "77"
let engScore = "88"

let avgScore = (Number(mathScore) + Number(engScore)) / 2

console.log(avgScore)



// if 문
let age = 25
if (age>=20){console.log('성인')} else if (age>=17){console.log('고등학생')} else if (age>=14){console.log('중학생')} else if (age>=8){console.log('초등학생')} else if (age>=0){console.log('유아')} else {console.log('0세보다 작을 수 없습니다.')}



// 삼항 연산자
let now = new Date().getHours();
(now<=11) ? console.log('오전') : console.log('오후')



// for 문 실습
for(let i=0; i<=10000;i++){if(i%13===0 && i%2===1){console.log(i)}}
// 이거 말고 프롬프트 하려면 콘솔창에 넣어야함



// for 문 구구단
for(let i=1; i<10; i++) {for(let j=1; j<10; j++){console.log(`${i} * ${j} = ${i * j}`);}}



// 2 또는 5의 배수
let sum = 0
for (let i=0; i<=100;i++){ if (i%2===0 || i%5===0) {sum+=i;}} console.log(sum);



// multiply() - 함수 선언문
function multiply(a, b) {return a * b;}
console.log(multiply(6, 7));



// square() - 함수 표현식
let square = function(num) {console.log(num * num)}
console.log(9);



// 배열과 반복
let arr = [];
for(let i=1; i<=100; i++){arr.push(i);}
// for 문
let plus = 0;
for(let i =0; i< arr.length; i++) {plus += arr[i];}
// for...of 문
let plus2 = 0;
for(let num of arr){ plus2 += num}
// forEach
let plus3 = 0;
arr.forEach((num) => {plus3 += num})

console.log(plus, plus2, plus3);



