const m_a = 'm_A';

function m_fnA() {
    console.log('m_fnA');
}

let a = { m_a, m_fnA, m_a2: m_a };
module.exports = a;
// 전체적으로 보낼수 있는 코드
