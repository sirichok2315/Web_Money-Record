const budgetForm = document.querySelector('#budgetform');
let budgetArray = [];

budgetForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const item = document.querySelector('#item').value;
    const amount = parseFloat(document.querySelector('#amout').value) || 0;
    const date = document.querySelector('#date').value;
    const time = document.querySelector('#time').value;

    if (amount === 0) {
        alert('กรุณากรอกจำนวนเงินให้ถูกต้อง (ต้องไม่เป็น 0)');
        return;
    }

    if (amount < 0 || isNaN(amount)) {
        alert('จำนวนเงินต้องมากกว่า 0');
        return;
    }

    const incomeCheckbox = document.querySelector('#type1');
    const isIncome = incomeCheckbox ? incomeCheckbox.checked : false;
    const type = isIncome ? 'รายรับ' : 'รายจ่าย';

    const budgetData = {
        id: Date.now(),
        name: item,
        amount: amount,
        date: date,
        time: time,
        type: type
    };

    budgetArray.push(budgetData);
    console.log('Item:', item);
    console.log('Amount:', amount);
    console.log('Type:', type);
    console.log('Budget Array:', budgetArray);

    renderTransactions();
    updateSummary();

    budgetForm.reset();
    if (document.querySelector('#type1')) {
        document.querySelector('#type1').checked = true;
    }
});

function renderTransactions() {
    const listIncome = document.querySelector('#listIncome');
    const expenseList = document.querySelector('#expenseList');

    listIncome.querySelectorAll('li').forEach(li => li.remove());
    expenseList.querySelectorAll('li').forEach(li => li.remove());

    budgetArray.forEach(function (transaction, index) {
        const listItem = document.createElement("li");
        const timeText = transaction.time ? ` (${transaction.time})` : '';

        // สร้างข้อความรายการ
        const textSpan = document.createElement("span");
        textSpan.textContent = `${transaction.date}${timeText} - ${transaction.name}: ${transaction.amount.toLocaleString()} บาท `;
        listItem.appendChild(textSpan);

        // สร้างปุ่มลบรายการ
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "ลบ";
        deleteBtn.style.marginLeft = "10px";
        deleteBtn.onclick = function () {
            deleteTransaction(index);
        };
        listItem.appendChild(deleteBtn);

        if (transaction.type === 'รายรับ') {
            listIncome.appendChild(listItem);
        } else {
            expenseList.appendChild(listItem);
        }
        //แยกสีรายรับและรายจ่าย
        if (transaction.type === 'รายรับ') {
            textSpan.style.color = "green";
        } else {
            textSpan.style.color = "red";
        }
        listItem.appendChild(textSpan);
    });
    
}


function deleteTransaction(index) {
    budgetArray.splice(index, 1);
    renderTransactions();
    updateSummary();
}
//ลบข้อมูลทั้งหมด
if (clearAllBtn) {
    clearAllBtn.addEventListener('click', function () {
        budgetArray = [];
        renderTransactions();
        updateSummary();
    });
}

function updateSummary() {
    const totalIncome = budgetArray
        .filter(item => item.type === 'รายรับ')
        .reduce((sum, item) => sum + item.amount, 0);

    const totalExpense = budgetArray
        .filter(item => item.type === 'รายจ่าย')
        .reduce((sum, item) => sum + item.amount, 0);

    const netTotal = totalIncome - totalExpense;

    document.querySelector('#totalIncome').textContent = `ยอดรวมรายรับ ${totalIncome.toLocaleString()} บาท`;
    document.querySelector('#totalExpense').textContent = `ยอดรวมรายจ่าย ${totalExpense.toLocaleString()} บาท`;
    document.querySelector('#summary').textContent = `ยอดรวมคงเหลือ ${netTotal.toLocaleString()} บาท`;
}

