document.addEventListener('DOMContentLoaded', () => {
    
    
    const burgerBtn = document.getElementById('burgerBtn');
    const mainNav = document.getElementById('mainNav');

    if (burgerBtn && mainNav) {
        burgerBtn.addEventListener('click', () => {
            mainNav.classList.toggle('header__nav_open');
        });
    }

    
    const regForm = document.getElementById('regForm');
    
    if (regForm) {
        regForm.setAttribute('novalidate', true); 

        regForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            
            document.querySelectorAll('.auth-form__error').forEach(el => el.remove());

            const emailInput = document.getElementById('email');
            const passwordInput = document.getElementById('password');
            const confirmInput = document.getElementById('confirmPassword');
            
            let isValid = true;

            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value.trim())) {
                showError(emailInput, 'Введите корректный адрес электронной почты.');
                isValid = false;
            }

           
            if (passwordInput.value.length < 6) {
                showError(passwordInput, 'Пароль должен быть не менее 6 символов.');
                isValid = false;
            } else if (passwordInput.value !== confirmInput.value) {
                showError(confirmInput, 'Пароли не совпадают.');
                isValid = false;
            }

            if (isValid) {
                alert('Регистрация прошла успешно! (Демо)');
                regForm.reset();
                window.location.href = 'account.html';
            }
        });

        function showError(inputElement, message) {
            const errorSpan = document.createElement('span');
            errorSpan.className = 'auth-form__error';
            errorSpan.textContent = message;
            inputElement.closest('.auth-form__field').appendChild(errorSpan);
        }
    }

    
    const operationForm = document.getElementById('operationForm');
    
    if (operationForm) {
        const operationsContainer = document.getElementById('operationsContainer');
        const totalBalanceEl = document.getElementById('totalBalance');
        const totalIncomeEl = document.getElementById('totalIncome');
        const totalExpenseEl = document.getElementById('totalExpense');
        const progressFill = document.getElementById('progressFill');
        const loadMoreBtn = document.getElementById('loadMoreBtn');

        
        let operations = [
            { id: 1, name: 'Зарплата', amount: 50000, type: 'income' },
            { id: 2, name: 'Продукты супермаркет', amount: 4500, type: 'expense' },
            { id: 3, name: 'Аренда жилья', amount: 15000, type: 'expense' },
            { id: 4, name: 'Курсы по вебу', amount: 3000, type: 'expense' }
        ];

        const ITEMS_PER_PAGE = 3;
        let visibleCount = ITEMS_PER_PAGE;

        function updateTracker() {
            let income = 0;
            let expense = 0;

            operations.forEach(op => {
                if (op.type === 'income') income += op.amount;
                if (op.type === 'expense') expense += op.amount;
            });

            const balance = income - expense;

            totalBalanceEl.textContent = `${balance} руб.`;
            totalIncomeEl.textContent = `${income} руб.`;
            totalExpenseEl.textContent = `${expense} руб.`;

            
            if (income === 0) {
                progressFill.style.width = '0%';
                progressFill.style.backgroundColor = '#dee2e6';
            } else {
                const expensePercentage = Math.min((expense / income) * 100, 100);
                progressFill.style.width = `${expensePercentage}%`;
                
                
                if (expensePercentage > 80) {
                    progressFill.style.backgroundColor = '#d90429';
                } else {
                    progressFill.style.backgroundColor = '#2b9348';
                }
            }

            
            renderList();
        }

        function renderList() {
            operationsContainer.innerHTML = '';
            
            operations.forEach((op, index) => {
                const li = document.createElement('li');
                li.className = 'operations-list__item';
                
                
                if (index >= visibleCount) {
                    li.classList.add('operations-list__item_hidden');
                }

                const amountClass = op.type === 'income' ? 'operations-list__amount_income' : 'operations-list__amount_expense';
                const prefix = op.type === 'income' ? '+' : '-';

                li.innerHTML = `
                    <span class="operations-list__name">${op.name}</span>
                    <span class="${amountClass}">${prefix}${op.amount} руб.</span>
                `;
                operationsContainer.appendChild(li);
            });

           
            if (operations.length <= visibleCount) {
                loadMoreBtn.style.display = 'none';
            } else {
                loadMoreBtn.style.display = 'block';
            }
        }

        
        operationForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = document.getElementById('opName');
            const amountInput = document.getElementById('opAmount');
            const typeSelect = document.getElementById('opType');

            const newOp = {
                id: Date.now(),
                name: nameInput.value.trim(),
                amount: parseFloat(amountInput.value),
                type: typeSelect.value
            };

            operations.unshift(newOp); 
            operationForm.reset();
            updateTracker();
        });

        
        loadMoreBtn.addEventListener('click', () => {
            visibleCount += ITEMS_PER_PAGE;
            renderList();
        });

        
        updateTracker();
    }
});