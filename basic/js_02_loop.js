// 배열
let ary = [100, 200, 300, 400, 500];

for (let i = 0; i < ary.length; i++) {
    console.log(ary[i]);
}

for (let i in ary) {
    console.log(ary[i]);
}

let obj = {
    a: 100,
    b: 200,
    c: 300,
};

for (let item of ary) {
    console.log(item);
}

ary.forEach(function (item) {
    console.log(item);
});

ary.forEach((item) => console.log(item)); // 화살표 함수 // 익명 함수 만드는 방법
ary.map((x) => x * 2).forEach((item) => console.log(item)); // 2배
// map, filter(조건 만족하는지 찾을때), reduce(앞에 있는 결과를 내가 현재 사용하고자 할때), some, every
let total = ary.filter((x) => x >= 300).reduce((tot, x) => (tot += x));
console.log(total);

let result = ary.some((x) => x >= 500);
console.log(result);

// while문 직접 해보기(확인)
