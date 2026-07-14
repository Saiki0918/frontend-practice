// 分类列表
const incomeCategories = ['工资薪资', '兼职收入', '投资收益', '红包收入', '其他收入'];
const expenseCategories = ['餐饮美食', '交通出行', '购物消费', '娱乐休闲', '生活日用', '医疗健康'];
const categoryIcons = {
    '工资薪资': '💰', '兼职收入': '💼', '投资收益': '📈', '红包收入': '🧧', '其他收入': '💵',
    '餐饮美食': '🍔', '交通出行': '🚗', '购物消费': '🛒', '娱乐休闲': '🎮', '生活日用': '🏠', '医疗健康': '💊'
};

// =================== 本地存储 ===================
// 初始化本地存储
const STORAGE_KEY = 'account_book_records';

function getRecords() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

// 更新本地存储
function updateRecords(records) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

// 增加记录 
function addRecord(record) {
    const records = getRecords();
    records.unshift(record);
    updateRecords(records);
}

// 删除记录
function deleteRecord(id){
    const records = getRecords();
    updateRecords(records.filter(r => r.id !== id));
}

// =================== 日期格式化及确定日期范围 ===================
// 日期格式化
function formatDate(date) {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function getWeekRange() {
    const today = new Date();
    const weekday = today.getDay();
    const mondayOffset = weekday === 0 ? -6 : 1 - weekday;
    const monday = new Date(today);
    monday.setDate(today.getDate() + mondayOffset);
    monday.setHours(0, 0, 0, 0);
    const sunday = new Date(today);
    sunday.setDate(monday.getDate() + 6);
    sunday.setHours(23, 59, 59, 999);
    return {monday: monday, sunday: sunday};
}

// =================== DOM元素及事件初始化 ===================
// 初始化
document.addEventListener("DOMContentLoaded", () => {
    // 总金额及笔数DOM
    const totalIncome = document.querySelector(".income-value");
    const totalExpense = document.querySelector(".expense-value");
    const totalBalance = document.querySelector(".balance-value");
    const totalIncomeAmount = document.querySelector(".income-amount");
    const totalExpenseAmount = document.querySelector(".expense-amount");
    const totalBalanceAmount = document.querySelector(".balance-amount");
    // 记一笔DOM
    const accountAction = document.querySelector(".account-action");
    const accountActionTitle = document.querySelector(".account-action-title");
    const accountActionBtn = document.querySelectorAll(".action-btn");
    const accountActionAmount = document.querySelector(".account-amount");
    const accountActionCategory = document.querySelector(".account-category");
    const accountActionDate = document.querySelector(".account-date");
    const accountActionNote = document.querySelector(".account-note");
    const submitBtn = document.querySelector(".submit-btn");
    // 历史记录DOM
    const historyBtns = document.querySelectorAll(".history-btn");
    const historyDate = document.querySelector(".history-date");
    const historyList = document.querySelector(".account-history-list");
    const historyDelete = document.querySelector(".history-delete");
    const bars = document.querySelectorAll(".bar");

    // 记一笔类型(income expense)
    let currentType = "income";
    // 历史记录筛选(all income expense)
    let historyFilter = "all";


    // 更新总金额面板
    function updateTotalAmount() {
        const records = getRecords();
        let incomeTotal = 0, incomeCount = 0;
        let expenseTotal = 0, expenseCount = 0;

        records.forEach(r => {
            if (r.type === "income") {
                const rDate = new Date(r.date);
                const {monday:m,sunday:s} = getWeekRange();
                if(rDate >= m && rDate <= s) {
                    incomeTotal += Number(r.amount);
                    incomeCount++;
                }
            } else {
                const rDate = new Date(r.date);
                const {monday:m,sunday:s} = getWeekRange();
                if(rDate >= m && rDate <= s) {
                    expenseTotal += Number(r.amount);
                    expenseCount++;
                }
            }
        });

        const balance = incomeTotal - expenseTotal;

        totalIncome.textContent = incomeTotal.toFixed(2);
        totalExpense.textContent = expenseTotal.toFixed(2);
        totalBalance.textContent = balance.toFixed(2);
        totalBalance.style.color = balance >= 0 ? "green" : "red";
        totalIncomeAmount.textContent = `共${incomeCount}笔`;
        totalExpenseAmount.textContent = `共${expenseCount}笔`;
        totalBalanceAmount.textContent = `共${incomeCount + expenseCount}笔`;
    }



    // =================== 记一笔 ===================
    // 更新列表
    function updateCategorySelect() {
        const categories = currentType === "income" ? incomeCategories : expenseCategories;
        accountActionCategory.innerHTML =
            `<option value="">请选择分类</option>` +
            categories.map(c => `<option value="${c}">${c}</option>`).join("");
    }

    // 记一笔类型按钮点击事件
    accountActionBtn.forEach(btn =>{
        btn.addEventListener("click",()=>{
            accountActionBtn.forEach(b => b.classList.remove("active"))
            btn.classList.add("active")
            currentType = btn.textContent.includes("收入") ? "income" : "expense";
            updateCategorySelect();
        });
    });

    // 记一笔初始化
    accountActionBtn.forEach(btn =>{
        if (btn.textContent.includes("收入")) {
            btn.classList.add("active");
        }
    });
    updateCategorySelect();
    accountActionDate.value = formatDate(new Date());

    // 提交
    submitBtn.addEventListener("click", () => {
        const amount = accountActionAmount.value.trim();
        const category = accountActionCategory.value;
        const date = accountActionDate.value;
        const note = accountActionNote.value;

        if (amount === "" || category === "" || date === "") {
            alert("请输入完整信息");
            return;
        }
        if (amount <= 0) {
            alert("请输入大于0的金额");
            return;
        }

        const record = {
            id: Date.now(),
            type: currentType,
            amount: amount,
            category: category,
            date: date,
            note: note || category,
        }

        addRecord(record);
        renderAll();
        accountActionAmount.value = "";
        accountActionCategory.value = "";
        accountActionDate.value = formatDate(new Date());
        accountActionNote.value = "";
        alert("记录成功");
    });

    // =================== 历史记录 ===================


    // 历史记录默认选中"全部"
    historyBtns.forEach(btn => {
        if (btn.textContent.includes("全部")) {
            btn.classList.add("active");
        }
    });
    historyDate.textContent = formatDate(new Date());
    renderAll();

    // 历史记录筛选按钮点击事件
    historyBtns.forEach(btn =>{
        btn.addEventListener("click",()=>{
            historyBtns.forEach(b => b.classList.remove("active"))
            btn.classList.add('active');
            if(btn.textContent.includes("全部")){
                historyFilter = "all";
            }else if(btn.textContent.includes("收入")){
                historyFilter = "income";
            }else if(btn.textContent.includes("支出")){
                historyFilter = "expense";
            }
            renderAll();
        })
    })

    //渲染历史列表
    function renderHistoryList(){
        let records = getRecords();
        if(historyFilter === "income"){
            records = records.filter(r =>{
                if(r.type === "expense") return false;
                const rDate = new Date(r.date);
                const {monday:m,sunday:s} = getWeekRange();
                if(rDate < m || rDate > s) return false;
                return true;
            });
        }else if(historyFilter === "expense"){
            records = records.filter(r =>{
                if(r.type === "income") return false;
                const rDate = new Date(r.date);
                const {monday:m,sunday:s} = getWeekRange();
                if(rDate < m || rDate > s) return false;
                return true;
            });
        }else{
            records = records.filter(r =>{
                const rDate = new Date(r.date);
                const {monday:m,sunday:s} = getWeekRange();
                if(rDate < m || rDate > s) return false;
                return true;
            });
        }
        if (records.length === 0) {
            historyList.innerHTML = '<div class="history-item" style="justify-content:center;padding:20px;color:#888;">暂无记录</div>';
            return;
        }
        historyList.innerHTML = records.map(r =>{
            const logo = categoryIcons[r.category];
            const amountcolor = r.type === "income" ? "green" : "red";
            const amountStr = r.type === "income" ? `+${Number(r.amount).toFixed(2)}` : `-${Number(r.amount).toFixed(2)}`;
            return `
                <div class="history-item">
                    <div class="item-left">
                        <div class="item-logo">${logo}</div>
                        <div class="item-info">
                            <p class="item-category">${r.category}</p>
                            <p class="item-note">${r.note}</p>
                        </div>
                    </div>
                    <div class="item-right">
                        <div class="item-detail">
                            <p class="item-amount" style="color: ${amountcolor};">${amountStr}</p>
                            <p class="item-date">${r.date}</p>
                        </div>
                        <button class="delete-btn" data-id="${r.id}">×</button>
                    </div>
                </div>
                `
        }).join("");
        // 绑定删除按钮事件
        historyList.querySelectorAll(".delete-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                deleteRecord(Number(btn.dataset.id));
                renderAll();
            });
        });
    }

    // ===================图表 ===================
    // 渲染图表
    function updateChart() {
        const records = getRecords();
        const { monday } = getWeekRange();
        const dailyExpense = new Array(7).fill(0);

        records.forEach(r => {
            if (r.type !== "expense") return;
            const rDate = new Date(r.date);
            const { monday: m, sunday: s } = getWeekRange();
            if (rDate < m || rDate > s) return;
            const dayIndex = rDate.getDay() === 0 ? 6 : rDate.getDay() - 1;
            dailyExpense[dayIndex] += Number(r.amount);
        });

        const maxExpense = Math.max(...dailyExpense, 1);
        bars.forEach((bar, i) => {
            bar.style.height = (dailyExpense[i] / maxExpense * 100) + "%";
        });
    }

    // 刷新全部视图
    function renderAll() {
        renderHistoryList();
        updateTotalAmount();
        updateChart();
    }

})