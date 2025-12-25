document.addEventListener('DOMContentLoaded', function() {
    // Элементы DOM
    const usersContainer = document.getElementById('users-container');
    const loadUsersBtn = document.getElementById('load-users');
    const clearUsersBtn = document.getElementById('clear-users');
    const userCountSelect = document.getElementById('user-count');
    const loadingElement = document.getElementById('loading');
    const errorElement = document.getElementById('error');
    const errorMessage = document.getElementById('error-message');
    const retryBtn = document.getElementById('retry-btn');
    const loadedCountElement = document.getElementById('loaded-count');
    const loadTimeElement = document.getElementById('load-time');
    
    // Базовый URL API
    const API_URL = 'https://jsonplaceholder.typicode.com';
    
    // Переменные состояния
    let usersLoaded = 0;
    let loadTime = 0;
    
    // Инициализация приложения
    function init() {
        // Загрузить пользователей при запуске
        loadUsers();
        
        // Назначить обработчики событий
        loadUsersBtn.addEventListener('click', loadUsers);
        clearUsersBtn.addEventListener('click', clearUsers);
        retryBtn.addEventListener('click', loadUsers);
    }
    
    // Функция загрузки пользователей
    async function loadUsers() {
        // Сбросить сообщение об ошибке
        hideError();
        
        // Показать индикатор загрузки
        showLoading();
        
        // Очистить контейнер пользователей
        usersContainer.innerHTML = '';
        
        // Получить количество пользователей для загрузки
        const userCount = parseInt(userCountSelect.value);
        
        try {
            // Засечь время начала загрузки
            const startTime = performance.now();
            
            // Выполнить асинхронный запрос к API
            const response = await fetch(`${API_URL}/users`);
            
            // Проверить, успешен ли запрос
            if (!response.ok) {
                throw new Error(`Ошибка HTTP: ${response.status}`);
            }
            
            // Получить данные в формате JSON
            const allUsers = await response.json();
            
            // Засечь время окончания загрузки
            const endTime = performance.now();
            loadTime = Math.round(endTime - startTime);
            
            // Обновить статистику
            updateStats(userCount, loadTime);
            
            // Скрыть индикатор загрузки
            hideLoading();
            
            // Получить случайных пользователей
            const randomUsers = getRandomUsers(allUsers, userCount);
            
            // Отобразить пользователей
            displayUsers(randomUsers);
            
        } catch (error) {
            // Скрыть индикатор загрузки
            hideLoading();
            
            // Показать сообщение об ошибке
            showError(`Не удалось загрузить данные: ${error.message}`);
            console.error('Ошибка загрузки данных:', error);
        }
    }
    
    // Функция получения случайных пользователей из массива
    function getRandomUsers(allUsers, count) {
        // Создать копию массива
        const usersCopy = [...allUsers];
        const randomUsers = [];
        
        // Выбрать случайных пользователей
        for (let i = 0; i < count && usersCopy.length > 0; i++) {
            const randomIndex = Math.floor(Math.random() * usersCopy.length);
            randomUsers.push(usersCopy[randomIndex]);
            usersCopy.splice(randomIndex, 1);
        }
        
        return randomUsers;
    }
    
    // Функция отображения пользователей
    function displayUsers(users) {
        usersContainer.innerHTML = '';
        
        users.forEach(user => {
            const userCard = createUserCard(user);
            usersContainer.appendChild(userCard);
        });
        
        // Обновить количество загруженных пользователей
        usersLoaded = users.length;
        loadedCountElement.textContent = usersLoaded;
    }
    
    // Функция создания карточки пользователя
    function createUserCard(user) {
        const card = document.createElement('div');
        card.className = 'user-card';
        
        // Сгенерировать случайный цвет для аватара
        const colors = ['#3498db', '#2ecc71', '#e74c3c', '#f39c12', '#9b59b6', '#1abc9c'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Получить инициалы пользователя
        const initials = user.name.split(' ').map(name => name[0]).join('');
        
        card.innerHTML = `
            <div class="user-header">
                <div class="user-avatar" style="background-color: ${randomColor};">
                    ${initials}
                </div>
                <div class="user-info">
                    <h3>${user.name}</h3>
                    <p>@${user.username}</p>
                </div>
            </div>
            <div class="user-details">
                <div class="detail-item">
                    <i class="fas fa-envelope"></i>
                    <div>
                        <strong>Email:</strong>
                        <p>${user.email}</p>
                    </div>
                </div>
                <div class="detail-item">
                    <i class="fas fa-phone"></i>
                    <div>
                        <strong>Телефон:</strong>
                        <p>${user.phone}</p>
                    </div>
                </div>
                <div class="detail-item">
                    <i class="fas fa-globe"></i>
                    <div>
                        <strong>Веб-сайт:</strong>
                        <p>${user.website}</p>
                    </div>
                </div>
                <div class="detail-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <div>
                        <strong>Адрес:</strong>
                        <p>${user.address.city}, ${user.address.street}, ${user.address.suite}</p>
                    </div>
                </div>
                <div class="user-company">
                    <h4><i class="fas fa-briefcase"></i> ${user.company.name}</h4>
                    <p>${user.company.catchPhrase}</p>
                    <p><em>${user.company.bs}</em></p>
                </div>
            </div>
        `;
        
        return card;
    }
    
    // Функция очистки пользователей
    function clearUsers() {
        usersContainer.innerHTML = '';
        usersLoaded = 0;
        loadedCountElement.textContent = usersLoaded;
        loadTimeElement.textContent = '0 мс';
    }
    
    // Функция обновления статистики
    function updateStats(count, time) {
        loadedCountElement.textContent = count;
        loadTimeElement.textContent = `${time} мс`;
    }
    
    // Функции для управления UI состояниями
    function showLoading() {
        loadingElement.style.display = 'flex';
    }
    
    function hideLoading() {
        loadingElement.style.display = 'none';
    }
    
    function showError(message) {
        errorMessage.textContent = message;
        errorElement.style.display = 'flex';
    }
    
    function hideError() {
        errorElement.style.display = 'none';
    }
    
    // Инициализировать приложение
    init();
});