// script.js

// Простий код без складних функцій
document.addEventListener('DOMContentLoaded', function() {
    console.log('Скрипт завантажено!');
    
    // Дані про автомобілі
    const cars = [
        { id: 1, name: 'Toyota Camry', count: 3, price: 1200, transmission: 'Автоматична', class: 'Бізнес' },
        { id: 2, name: 'Volkswagen Golf', count: 5, price: 750, transmission: 'Механічна', class: 'Економ' },
        { id: 3, name: 'BMW 5 Series', count: 2, price: 2200, transmission: 'Автоматична', class: 'Преміум' },
        { id: 4, name: 'Tesla Model 3', count: 2, price: 1800, transmission: 'Електро', class: 'Електро' },
        { id: 5, name: 'Skoda Octavia', count: 4, price: 900, transmission: 'Автоматична', class: 'Комфорт' },
        { id: 6, name: 'Ford Focus', count: 1, price: 700, transmission: 'Механічна', class: 'Економ' }
    ];
    
    // Бронювання
    let bookings = [
        {
            id: 1,
            carId: 2,
            carName: 'Volkswagen Golf',
            days: 5,
            total: 3750,
            startDate: '2024-03-03',
            endDate: '2024-03-08',
            userName: 'Олег Петренко',
            status: 'Очікує підтвердження'
        },
        {
            id: 2,
            carId: 1,
            carName: 'Toyota Camry',
            days: 1,
            total: 1200,
            startDate: '2024-03-03',
            endDate: '2024-03-04',
            userName: 'Іван Сидоренко',
            status: 'Очікує підтвердження'
        },
        {
            id: 3,
            carId: 1,
            carName: 'Toyota Camry',
            days: 3,
            total: 3600,
            startDate: '2024-03-12',
            endDate: '2024-03-15',
            userName: 'Марія Коваленко',
            status: 'Підтверджено'
        }
    ];
    
    // Оновлюємо кількість авто
    cars[0].count = 1; // Toyota Camry
    cars[1].count = 4; // VW Golf
    
    // Знаходимо елементи
    const carsGrid = document.querySelector('.cars-grid');
    const bookingsList = document.querySelector('.bookings-list');
    const filterBar = document.querySelector('.filter-bar');
    
    console.log('carsGrid:', carsGrid);
    console.log('bookingsList:', bookingsList);
    
    // Функція для показу форми бронювання
    window.showBookingForm = function(carId) {
        console.log('showBookingForm викликано з carId:', carId);
        
        const car = cars.find(c => c.id === carId);
        if (!car) {
            alert('Автомобіль не знайдено');
            return;
        }
        
        if (car.count <= 0) {
            alert('Автомобіль недоступний');
            return;
        }
        
        // Проста форма
        const name = prompt('Введіть ваше ім\'я:');
        if (!name) return;
        
        const email = prompt('Введіть ваш email:');
        if (!email || !email.includes('@')) {
            alert('Невірний email');
            return;
        }
        
        const phone = prompt('Введіть ваш телефон:');
        if (!phone) return;
        
        const days = parseInt(prompt('Кількість днів оренди:', '1')) || 1;
        
        // Створюємо бронювання
        const total = car.price * days;
        const today = new Date();
        const endDate = new Date(today);
        endDate.setDate(endDate.getDate() + days);
        
        const newBooking = {
            id: Date.now(),
            carId: car.id,
            carName: car.name,
            days: days,
            total: total,
            startDate: today.toISOString().split('T')[0],
            endDate: endDate.toISOString().split('T')[0],
            userName: name,
            status: 'Очікує підтвердження'
        };
        
        bookings.unshift(newBooking);
        car.count--;
        
        // Оновлюємо відображення
        updateCarsDisplay();
        updateBookingsDisplay();
        
        alert(`Дякуємо, ${name}! Бронювання ${car.name} додано!`);
    };
    
    // Функція для скасування бронювання
    window.cancelBooking = function(bookingId) {
        console.log('cancelBooking викликано з bookingId:', bookingId);
        
        if (!confirm('Ви впевнені, що хочете скасувати бронювання?')) return;
        
        const index = bookings.findIndex(b => b.id === bookingId);
        if (index === -1) return;
        
        const booking = bookings[index];
        const car = cars.find(c => c.id === booking.carId);
        
        if (car && booking.status !== 'Скасовано') {
            car.count++;
        }
        
        booking.status = 'Скасовано';
        
        updateCarsDisplay();
        updateBookingsDisplay();
    };
    
    // Функція для підтвердження бронювання
    window.confirmBooking = function(bookingId) {
        console.log('confirmBooking викликано з bookingId:', bookingId);
        
        const booking = bookings.find(b => b.id === bookingId);
        if (!booking) return;
        
        booking.status = 'Підтверджено';
        updateBookingsDisplay();
    };
    
    // Оновлення списку автомобілів
    function updateCarsDisplay() {
        if (!carsGrid) return;
        
        carsGrid.innerHTML = '';
        
        cars.forEach(car => {
            const card = document.createElement('article');
            card.className = 'car-card';
            card.dataset.carId = car.id;
            
            const badgeClass = car.count === 1 ? 'low' : '';
            const badgeText = car.count === 1 ? 'Останній!' : car.count + ' авто';
            
            card.innerHTML = `
                <div class="car-img-wrap">
                    <img src="${car.name.toLowerCase().replace(/\s+/g, '')}.webp" alt="${car.name}" onerror="this.src='https://via.placeholder.com/600x400?text=${car.name}'">
                    <span class="car-badge ${badgeClass}">${badgeText}</span>
                </div>
                <div class="car-info">
                    <h3 class="car-model">${car.name}</h3>
                    <div class="car-specs">
                        <span class="car-spec">⚙️ ${car.transmission}</span>
                        <span class="car-spec">🏷️ ${car.class}</span>
                    </div>
                    <div class="car-footer">
                        <div class="car-price">${car.price.toLocaleString()} грн <small>/ добу</small></div>
                        <button class="btn-book" onclick="showBookingForm(${car.id})" ${car.count === 0 ? 'disabled' : ''}>
                            ${car.count === 0 ? 'Немає' : 'Забронювати'}
                        </button>
                    </div>
                </div>
            `;
            
            carsGrid.appendChild(card);
        });
    }
    
    // Оновлення списку бронювань
    function updateBookingsDisplay() {
        if (!bookingsList) return;
        
        bookingsList.innerHTML = '';
        
        bookings.forEach(booking => {
            const card = document.createElement('div');
            card.className = 'booking-card';
            
            const formatDate = (date) => {
                const d = new Date(date);
                return d.toLocaleDateString('uk-UA', { day: 'numeric', month: 'short' });
            };
            
            const getDayWord = (days) => {
                if (days === 1) return 'доба';
                if (days >= 2 && days <= 4) return 'доби';
                return 'діб';
            };
            
            const isPending = booking.status === 'Очікує підтвердження';
            const isCancelled = booking.status === 'Скасовано';
            
            card.innerHTML = `
                <div>
                    <div class="booking-model">${booking.carName}</div>
                    <div class="booking-dates">📅 ${formatDate(booking.startDate)} — ${formatDate(booking.endDate)} · ${booking.days} ${getDayWord(booking.days)}</div>
                    <div style="color: #6b6b6b; font-size: 0.8rem;">👤 ${booking.userName}</div>
                </div>
                <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 8px;">
                    <div class="booking-total">${booking.total.toLocaleString()} грн</div>
                    <span class="booking-status ${isCancelled ? 'cancelled' : ''}">${booking.status}</span>
                    <div style="display: flex; gap: 5px;">
                        ${!isCancelled ? `
                            <button class="btn-cancel-booking" onclick="cancelBooking(${booking.id})" style="background: #e8382f; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; font-size: 0.8rem;">
                                ✕ Скасувати
                            </button>
                        ` : ''}
                        ${isPending ? `
                            <button class="btn-confirm-booking" onclick="confirmBooking(${booking.id})" style="background: #28a745; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; font-size: 0.8rem;">
                                ✓ Підтвердити
                            </button>
                        ` : ''}
                    </div>
                </div>
            `;
            
            bookingsList.appendChild(card);
        });
    }
    
    // Налаштування фільтрів
    if (filterBar) {
        const filterBtns = filterBar.querySelectorAll('.filter-btn');
        
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                filterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                const filter = this.textContent.trim();
                let filteredCars = cars;
                
                if (filter === 'Автомат') {
                    filteredCars = cars.filter(c => c.transmission === 'Автоматична');
                } else if (filter === 'Механіка') {
                    filteredCars = cars.filter(c => c.transmission === 'Механічна');
                } else if (filter === 'Електро') {
                    filteredCars = cars.filter(c => c.transmission === 'Електро');
                }
                
                // Тимчасово оновлюємо відображення
                carsGrid.innerHTML = '';
                filteredCars.forEach(car => {
                    const card = document.createElement('article');
                    card.className = 'car-card';
                    card.innerHTML = `
                        <div class="car-img-wrap">
                            <img src="${car.name.toLowerCase().replace(/\s+/g, '')}.webp" alt="${car.name}" onerror="this.src='https://via.placeholder.com/600x400?text=${car.name}'">
                            <span class="car-badge ${car.count === 1 ? 'low' : ''}">${car.count === 1 ? 'Останній!' : car.count + ' авто'}</span>
                        </div>
                        <div class="car-info">
                            <h3 class="car-model">${car.name}</h3>
                            <div class="car-specs">
                                <span class="car-spec">⚙️ ${car.transmission}</span>
                                <span class="car-spec">🏷️ ${car.class}</span>
                            </div>
                            <div class="car-footer">
                                <div class="car-price">${car.price.toLocaleString()} грн <small>/ добу</small></div>
                                <button class="btn-book" onclick="showBookingForm(${car.id})" ${car.count === 0 ? 'disabled' : ''}>
                                    ${car.count === 0 ? 'Немає' : 'Забронювати'}
                                </button>
                            </div>
                        </div>
                    `;
                    carsGrid.appendChild(card);
                });
            });
        });
    }
    
    // Додаємо стилі
    const style = document.createElement('style');
    style.textContent = `
        .btn-book:disabled {
            background-color: #6b6b6b !important;
            cursor: not-allowed;
            opacity: 0.6;
        }
        .btn-book:disabled:hover {
            transform: none;
        }
        .filter-btn.active {
            background: #e8382f;
            color: white;
            border-color: #e8382f;
        }
        .booking-status.cancelled {
            background: rgba(232, 56, 47, 0.1);
            color: #e8382f;
        }
        .btn-cancel-booking:hover {
            background: #c62b23 !important;
        }
        .btn-confirm-booking:hover {
            background: #218838 !important;
        }
    `;
    document.head.appendChild(style);
    
    // Початкове відображення
    updateCarsDisplay();
    updateBookingsDisplay();
    
    console.log('Готово! Кнопки мають працювати.');
});