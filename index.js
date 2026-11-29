const bill = prompt('Вкажіть сумму рахунку');
const tipsPercent = prompt('Вкажіть відсоток чайових');

if (bill === null || tipsPercent === null) {
  alert('Canceled.');
} else {
  const billNumber = Number(bill);
  const tipNumber = Number(tipsPercent);
  if (
    bill.trim() === '' ||
    tipsPercent.trim() === '' ||
    Number.isNaN(billNumber) ||
    Number.isNaN(tipNumber) ||
    billNumber <= 0 ||
    tipNumber < 0 ||
    tipNumber > 100
  ) {
    alert('Invalid input data');
  } else {
    const tipAmount = (billNumber * tipNumber) / 100;
    const totalSum = billNumber + tipAmount;
    alert(
      `Check sum: ${billNumber.toFixed(2)}\nTip: ${tipNumber}%\nTip amount: ${tipAmount.toFixed(2)}\nTotal sum to pay: ${totalSum.toFixed(2)}`
    );
  }
}
