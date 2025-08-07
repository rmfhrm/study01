// 변수 (es6기준)
let a = 10; //변수
const b = '가나다'; //상수
var c = true; //프로퍼티(window, global객체)

console.info(a, b, c);
console.log(console);

//var console = 'abcd';
//console.log(console); 키원드 덮어씌우지 말자

console.log(10 + 20); // 상수풀
console.log('============================');

// 자바스크립트 데이터 타입
console.log(typeof 10); //number
console.log(typeof 10.1); //number
console.log(typeof '12345'); //string
console.log(typeof true); //boolean
console.log(typeof function () {}); //function
console.log(typeof ((i) => i)); //function
console.log(typeof {}); //object
console.log(typeof []); //배열 // object
console.log(typeof aaaa); //undefined

console.log(1 + '2');
console.log('1' + 2);
console.log('1' / 2);
console.log('1' * 1 + 2);

// 템플릿 문자열
console.log(`1+2=${1 + 2}`);

// 비교연산자
console.log(123 == '123'); //값만 따지는 것이 == 2개이다.
console.log(123 === '123'); // 타입, 값 둘다 비교

// 형변환
console.log(Number('1') + 2);
console.log(Number(true) + 2);
console.log(Number('abcd'));
console.log(Number('123abcd'));
console.log(isNaN(Number('123abcd'))); // => Nanonumber // 숫자가 아니라면 true

// 구조분해할당
let arr = [1, 2, 3];
let [d, e, f] = arr;
console.log(d, e, f);

let [g = 0, h = 0, i = 0] = [1, 2];
console.log(g, h, i);

let { p1, p2, p3 } = {
    p1: 1,
    p2: 'str',
    p3: true,
};
console.log(p1, p2, p3);
