const example = document.querySelector('#dispatch-example');
const penalty = document.querySelector('#dispatch-penalty');
const penaltyValue = document.querySelector('#penalty-value');
const decisionNote = document.querySelector('#decision-note');
const numberFormat = new Intl.NumberFormat('vi-VN');
const dispatchCost = Number(example.dataset.dispatchCost);
const cases = [example.dataset.holdCostOne, example.dataset.holdCostTwo].map((holdCost, index) => ({
  holdCost: Number(holdCost),
  decision: document.querySelector(`#decision-${index === 0 ? 'one' : 'two'}`),
  cost: document.querySelector(`#cost-${index === 0 ? 'one' : 'two'}`),
}));

function updateDecision() {
  const fee = penalty.valueAsNumber;
  penaltyValue.value = numberFormat.format(fee);
  const decisions = cases.map(({ holdCost, decision, cost }) => {
    const holdTotal = holdCost + fee;
    const label = dispatchCost < holdTotal ? 'Giao ngay' : dispatchCost > holdTotal ? 'Giữ xe' : 'Hòa';
    decision.textContent = label;
    cost.textContent = numberFormat.format(Math.min(dispatchCost, holdTotal));
    return label;
  });

  if (decisions.includes('Hòa')) {
    decisionNote.textContent = 'Mức phạt trùng ngưỡng ở một mức cổng. Hai lựa chọn có cùng chi phí tại đó.';
  } else if (decisions[0] === decisions[1]) {
    decisionNote.textContent = `Quyết định giống nhau ở cả hai mức cổng: ${decisions[0].toLocaleLowerCase('vi-VN')}.`;
  } else {
    decisionNote.textContent = `Đảo chiều từ ${decisions[0].toLocaleLowerCase('vi-VN')} sang ${decisions[1].toLocaleLowerCase('vi-VN')}.`;
  }
}

penalty.addEventListener('input', updateDecision);
updateDecision();
document.querySelector('#penalty-control').hidden = false;
