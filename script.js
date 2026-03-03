// script.js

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
    
    // Оновлюємо кількість авто відповідно до бронювань
    cars[0].count = 1; // Toyota Camry
    cars[1].count = 4; // VW Golf
    
    // Отримуємо елементи
    const carsGrid = document.querySelector('.cars-grid');
    const bookingsList = document.querySelector('.bookings-list');
    const filterBar = document.querySelector('.filter-bar');
    
    // Функція для отримання URL зображення
    function getCarImageUrl(carName) {
        const images = {
            'Toyota Camry': 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600&q=80',
            'Volkswagen Golf': 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=600&q=80',
            'BMW 5 Series': 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80',
            'Tesla Model 3': 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&q=80',
            'Skoda Octavia': 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&q=80',
            'Ford Focus': 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&q=80'
        };
        return images[carName] || 'https://via.placeholder.com/600x400?text=' + carName.replace(/ /g, '+');
    }
    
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
        if (days < 1) {
            alert('Кількість днів має бути більше 0');
            return;
        }
        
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
        
        const booking = bookings.find(b => b.id === bookingId);
        if (!booking) return;
        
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
        
        let i = 0;
        while (i < cars.length) {
            const car = cars[i];
            
            const card = document.createElement('article');
            card.className = 'car-card';
            card.dataset.carId = car.id;
            
            const badgeClass = car.count === 1 ? 'low' : '';
            const badgeText = car.count === 1 ? 'Останній!' : car.count + ' авто';
            
            card.innerHTML = `
                <div class="car-img-wrap">
                    <img src="${getCarImageUrl(car.name)}" alt="${car.name}">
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
            i++;
        }
    }
    
    // Оновлення списку бронювань
    function updateBookingsDisplay() {
        if (!bookingsList) return;
        
        bookingsList.innerHTML = '';
        
        let i = 0;
        while (i < bookings.length) {
            const booking = bookings[i];
            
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
            i++;
        }
    }
    
    // Налаштування фільтрів
    if (filterBar) {
        const filterBtns = filterBar.querySelectorAll('.filter-btn');
        
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                filterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                const filter = this.textContent.trim();
                
                if (filter === 'Всі класи') {
                    updateCarsDisplay();
                } else if (filter === 'Автомат') {
                    const filteredCars = cars.filter(c => c.transmission === 'Автоматична');
                    displayFilteredCars(filteredCars);
                } else if (filter === 'Механіка') {
                    const filteredCars = cars.filter(c => c.transmission === 'Механічна');
                    displayFilteredCars(filteredCars);
                } else if (filter === 'Електро') {
                    const filteredCars = cars.filter(c => c.transmission === 'Електро');
                    displayFilteredCars(filteredCars);
                }
            });
        });
    }
    
    // Функція для відображення відфільтрованих авто
    function displayFilteredCars(filteredCars) {
        if (!carsGrid) return;
        
        carsGrid.innerHTML = '';
        
        let i = 0;
        while (i < filteredCars.length) {
            const car = filteredCars[i];
            
            const card = document.createElement('article');
            card.className = 'car-card';
            card.dataset.carId = car.id;
            
            const badgeClass = car.count === 1 ? 'low' : '';
            const badgeText = car.count === 1 ? 'Останній!' : car.count + ' авто';
            
            card.innerHTML = `
                <div class="car-img-wrap">
                    <img src="${getCarImageUrl(car.name)}" alt="${car.name}">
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
            i++;
        }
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
        .booking-card {
            transition: all 0.3s ease;
        }
        .booking-card:hover {
            transform: translateX(5px);
            border-color: #e8382f;
        }
    `;
    document.head.appendChild(style);
    
    // Початкове відображення
    updateCarsDisplay();
    updateBookingsDisplay();
    
    console.log('Готово! Кнопки мають працювати.');
});
