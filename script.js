// script.js

document.addEventListener('DOMContentLoaded', function() {
    console.log('Скрипт завантажено!');
    
    // Дані про автомобілі з детальною інформацією
    const cars = [
        { 
            id: 1, 
            name: 'Toyota Camry', 
            count: 3, 
            price: 1200, 
            transmission: 'Автоматична', 
            transmissionType: 'auto',
            class: 'Бізнес',
            year: 2024,
            engine: '2.5L Dynamic Force',
            power: '218 к.с.',
            acceleration: '8.3 сек',
            maxSpeed: '210 км/год',
            fuel: '7.2 л/100 км',
            drive: 'Передній',
            color: 'Чорний',
            seats: 5,
            doors: 4,
            features: [
                'Підігрів сидінь',
                'Клімат-контроль',
                'Камера заднього виду',
                'Парктронік',
                'Безключовий доступ',
                'Круїз-контроль'
            ]
        },
        { 
            id: 2, 
            name: 'Volkswagen Golf', 
            count: 5, 
            price: 750, 
            transmission: 'Механічна',
            transmissionType: 'manual',
            class: 'Економ',
            year: 2023,
            engine: '1.4L TSI',
            power: '150 к.с.',
            acceleration: '8.5 сек',
            maxSpeed: '210 км/год',
            fuel: '5.8 л/100 км',
            drive: 'Передній',
            color: 'Синій',
            seats: 5,
            doors: 5,
            features: [
                'Bluetooth',
                'Підігрів сидінь',
                'Кондиціонер',
                'Підсилювач керма',
                'Центральний замок'
            ]
        },
        { 
            id: 3, 
            name: 'BMW 5 Series', 
            count: 2, 
            price: 2200, 
            transmission: 'Автоматична',
            transmissionType: 'auto',
            class: 'Преміум',
            year: 2024,
            engine: '3.0L TwinPower Turbo',
            power: '340 к.с.',
            acceleration: '5.2 сек',
            maxSpeed: '250 км/год',
            fuel: '8.5 л/100 км',
            drive: 'Задній',
            color: 'Білий',
            seats: 5,
            doors: 4,
            features: [
                'Шкіряний салон',
                'Панорамний дах',
                'Автопілот',
                'Масаж сидінь',
                'Проекційний дисплей',
                'Адаптивний круїз'
            ]
        },
        { 
            id: 4, 
            name: 'Tesla Model 3', 
            count: 2, 
            price: 1800, 
            transmission: 'Електро',
            transmissionType: 'electric',
            class: 'Електро',
            year: 2024,
            engine: 'Електричний',
            power: '450 к.с.',
            acceleration: '3.3 сек',
            maxSpeed: '260 км/год',
            fuel: '15 kWh/100 км',
            drive: 'Повний',
            color: 'Червоний',
            seats: 5,
            doors: 4,
            features: [
                'Автопілот',
                'Скляний дах',
                'Великий екран',
                'Швидка зарядка',
                'Режим відпочинку',
                'Ігрова консоль'
            ]
        },
        { 
            id: 5, 
            name: 'Skoda Octavia', 
            count: 4, 
            price: 900, 
            transmission: 'Автоматична',
            transmissionType: 'auto',
            class: 'Комфорт',
            year: 2023,
            engine: '2.0L TDI',
            power: '190 к.с.',
            acceleration: '7.8 сек',
            maxSpeed: '220 км/год',
            fuel: '5.2 л/100 км',
            drive: 'Передній',
            color: 'Сірий',
            seats: 5,
            doors: 5,
            features: [
                'Великий багажник',
                'Парктронік',
                'Адаптивний круїз',
                'Підігрів керма',
                'Безключовий доступ'
            ]
        },
        { 
            id: 6, 
            name: 'Ford Focus', 
            count: 1, 
            price: 700, 
            transmission: 'Механічна',
            transmissionType: 'manual',
            class: 'Економ',
            year: 2022,
            engine: '1.5L EcoBoost',
            power: '160 к.с.',
            acceleration: '9.0 сек',
            maxSpeed: '200 км/год',
            fuel: '6.5 л/100 км',
            drive: 'Передній',
            color: 'Срібний',
            seats: 5,
            doors: 5,
            features: [
                'Мультимедіа SYNC',
                'Камера заднього виду',
                'Підігрів дзеркал',
                'Датчик світла'
            ]
        }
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
            'Skoda Octavia': 'https://github.com/martahladyniukoi2024-design/driveNow2/blob/main/skoda.webp',
            'Ford Focus': 'https://github.com/martahladyniukoi2024-design/driveNow2/blob/main/ford.webp'
        };
        return images[carName] || 'https://via.placeholder.com/600x400?text=' + carName.replace(/ /g, '+');
    }
    
    // Функція для показу детальної інформації про авто
    window.showCarDetails = function(carId) {
        const car = cars.find(c => c.id === carId);
        if (!car) return;
        
        // Створюємо модальне вікно з деталями
        const modal = document.createElement('div');
        modal.id = 'car-details-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
            backdrop-filter: blur(5px);
        `;
        
        // Формуємо список особливостей
        const featuresHTML = car.features.map(f => `<div style="
            background: rgba(232, 56, 47, 0.1);
            border: 1px solid #2a2a2a;
            border-radius: 20px;
            padding: 8px 15px;
            font-size: 0.9rem;
        ">✨ ${f}</div>`).join('');
        
        modal.innerHTML = `
            <div style="
                background: #141414;
                border: 1px solid #2a2a2a;
                border-radius: 16px;
                max-width: 1000px;
                width: 90%;
                max-height: 90vh;
                overflow-y: auto;
                position: relative;
            ">
                <button onclick="this.closest('#car-details-modal').remove()" style="
                    position: absolute;
                    top: 15px;
                    right: 15px;
                    background: #1c1c1c;
                    border: 1px solid #2a2a2a;
                    color: white;
                    width: 36px;
                    height: 36px;
                    border-radius: 50%;
                    font-size: 18px;
                    cursor: pointer;
                    z-index: 10;
                ">✕</button>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                    <!-- Зображення -->
                    <div style="position: relative;">
                        <img src="${getCarImageUrl(car.name)}" alt="${car.name}" style="
                            width: 100%;
                            height: 400px;
                            object-fit: cover;
                            border-radius: 16px 0 0 16px;
                        ">
                        <div style="
                            position: absolute;
                            top: 20px;
                            left: 20px;
                            background: ${car.count > 0 ? '#28a745' : '#e8382f'};
                            color: white;
                            padding: 8px 15px;
                            border-radius: 20px;
                            font-weight: bold;
                        ">${car.count > 0 ? '✓ В наявності' : '✕ Немає'}</div>
                    </div>
                    
                    <!-- Інформація -->
                    <div style="padding: 30px 30px 30px 0;">
                        <div style="color: #e8382f; font-size: 0.9rem; margin-bottom: 10px;">${car.class} · ${car.transmission}</div>
                        <h2 style="font-family: 'Bebas Neue', sans-serif; font-size: 3rem; margin-bottom: 10px; color: white;">${car.name}</h2>
                        <p style="color: #6b6b6b; margin-bottom: 20px;">${car.year} рік · ${car.color}</p>
                        
                        <!-- Характеристики -->
                        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; margin-bottom: 30px;">
                            <div style="text-align: center;">
                                <div style="font-size: 1.5rem; margin-bottom: 5px;">⚙️</div>
                                <div style="font-weight: bold; color: white;">${car.engine}</div>
                                <div style="color: #6b6b6b; font-size: 0.8rem;">Двигун</div>
                            </div>
                            <div style="text-align: center;">
                                <div style="font-size: 1.5rem; margin-bottom: 5px;">⚡</div>
                                <div style="font-weight: bold; color: white;">${car.power}</div>
                                <div style="color: #6b6b6b; font-size: 0.8rem;">Потужність</div>
                            </div>
                            <div style="text-align: center;">
                                <div style="font-size: 1.5rem; margin-bottom: 5px;">🔄</div>
                                <div style="font-weight: bold; color: white;">${car.transmission}</div>
                                <div style="color: #6b6b6b; font-size: 0.8rem;">Коробка</div>
                            </div>
                            <div style="text-align: center;">
                                <div style="font-size: 1.5rem; margin-bottom: 5px;">🚀</div>
                                <div style="font-weight: bold; color: white;">${car.acceleration}</div>
                                <div style="color: #6b6b6b; font-size: 0.8rem;">0-100 км/год</div>
                            </div>
                            <div style="text-align: center;">
                                <div style="font-size: 1.5rem; margin-bottom: 5px;">🛣️</div>
                                <div style="font-weight: bold; color: white;">${car.maxSpeed}</div>
                                <div style="color: #6b6b6b; font-size: 0.8rem;">Макс. швидкість</div>
                            </div>
                            <div style="text-align: center;">
                                <div style="font-size: 1.5rem; margin-bottom: 5px;">⛽</div>
                                <div style="font-weight: bold; color: white;">${car.fuel}</div>
                                <div style="color: #6b6b6b; font-size: 0.8rem;">Витрата</div>
                            </div>
                            <div style="text-align: center;">
                                <div style="font-size: 1.5rem; margin-bottom: 5px;">🪑</div>
                                <div style="font-weight: bold; color: white;">${car.seats} місць</div>
                                <div style="color: #6b6b6b; font-size: 0.8rem;">Місця</div>
                            </div>
                            <div style="text-align: center;">
                                <div style="font-size: 1.5rem; margin-bottom: 5px;">🚪</div>
                                <div style="font-weight: bold; color: white;">${car.doors} дверей</div>
                                <div style="color: #6b6b6b; font-size: 0.8rem;">Двері</div>
                            </div>
                            <div style="text-align: center;">
                                <div style="font-size: 1.5rem; margin-bottom: 5px;">⚙️</div>
                                <div style="font-weight: bold; color: white;">${car.drive}</div>
                                <div style="color: #6b6b6b; font-size: 0.8rem;">Привід</div>
                            </div>
                        </div>
                        
                        <!-- Особливості -->
                        <div style="margin-bottom: 30px;">
                            <h3 style="font-family: 'Bebas Neue', sans-serif; font-size: 1.5rem; margin-bottom: 15px; color: white;">Особливості</h3>
                            <div style="display: flex; flex-wrap: wrap; gap: 10px;">
                                ${featuresHTML}
                            </div>
                        </div>
                        
                        <!-- Ціна та кнопки -->
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <div>
                                <div style="color: #6b6b6b; font-size: 0.9rem;">Ціна за добу</div>
                                <div style="font-size: 2rem; font-weight: bold; color: #e8382f;">${car.price.toLocaleString()} грн</div>
                            </div>
                            <div style="display: flex; gap: 10px;">
                                <button onclick="this.closest('#car-details-modal').remove(); showBookingForm(${car.id})" class="btn btn-primary" ${car.count === 0 ? 'disabled' : ''}>
                                    ${car.count === 0 ? 'Немає в наявності' : 'Забронювати'}
                                </button>
                                <button onclick="this.closest('#car-details-modal').remove()" class="btn btn-outline">
                                    Закрити
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
    };
    
    // Функція для показу форми бронювання з календарем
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
        
        // Створюємо модальне вікно з формою
        const modal = document.createElement('div');
        modal.id = 'booking-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
            backdrop-filter: blur(5px);
        `;
        
        // Отримуємо сьогоднішню дату
        const today = new Date();
        const todayStr = today.toISOString().split('T')[0];
        
        // Дата завтра
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const tomorrowStr = tomorrow.toISOString().split('T')[0];
        
        modal.innerHTML = `
            <div style="
                background: #141414;
                border: 1px solid #2a2a2a;
                border-radius: 12px;
                padding: 30px;
                max-width: 500px;
                width: 90%;
                position: relative;
            ">
                <button onclick="this.closest('#booking-modal').remove()" style="
                    position: absolute;
                    top: 15px;
                    right: 15px;
                    background: none;
                    border: none;
                    color: #6b6b6b;
                    font-size: 24px;
                    cursor: pointer;
                ">✕</button>
                
                <h2 style="font-family: 'Bebas Neue', sans-serif; font-size: 2rem; margin-bottom: 20px; color: white;">
                    Бронювання ${car.name}
                </h2>
                
                <div style="margin-bottom: 20px;">
                    <label style="color: #6b6b6b; display: block; margin-bottom: 5px;">Ваше ім'я *</label>
                    <input type="text" id="modal-name" style="
                        width: 100%;
                        padding: 12px;
                        background: #1c1c1c;
                        border: 1px solid #2a2a2a;
                        border-radius: 6px;
                        color: white;
                        font-size: 16px;
                    ">
                </div>
                
                <div style="margin-bottom: 20px;">
                    <label style="color: #6b6b6b; display: block; margin-bottom: 5px;">Email *</label>
                    <input type="email" id="modal-email" style="
                        width: 100%;
                        padding: 12px;
                        background: #1c1c1c;
                        border: 1px solid #2a2a2a;
                        border-radius: 6px;
                        color: white;
                        font-size: 16px;
                    ">
                </div>
                
                <div style="margin-bottom: 20px;">
                    <label style="color: #6b6b6b; display: block; margin-bottom: 5px;">Телефон *</label>
                    <input type="tel" id="modal-phone" style="
                        width: 100%;
                        padding: 12px;
                        background: #1c1c1c;
                        border: 1px solid #2a2a2a;
                        border-radius: 6px;
                        color: white;
                        font-size: 16px;
                    ">
                </div>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 20px;">
                    <div>
                        <label style="color: #6b6b6b; display: block; margin-bottom: 5px;">Дата початку *</label>
                        <input type="date" id="modal-start-date" value="${todayStr}" min="${todayStr}" style="
                            width: 100%;
                            padding: 12px;
                            background: #1c1c1c;
                            border: 1px solid #2a2a2a;
                            border-radius: 6px;
                            color: white;
                            font-size: 16px;
                        ">
                    </div>
                    <div>
                        <label style="color: #6b6b6b; display: block; margin-bottom: 5px;">Дата кінця *</label>
                        <input type="date" id="modal-end-date" value="${tomorrowStr}" min="${tomorrowStr}" style="
                            width: 100%;
                            padding: 12px;
                            background: #1c1c1c;
                            border: 1px solid #2a2a2a;
                            border-radius: 6px;
                            color: white;
                            font-size: 16px;
                        ">
                    </div>
                </div>
                
                <div id="modal-price-info" style="
                    background: rgba(232, 56, 47, 0.1);
                    border-radius: 6px;
                    padding: 15px;
                    margin-bottom: 20px;
                ">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                        <span style="color: #6b6b6b;">Ціна за добу:</span>
                        <span style="color: white;">${car.price.toLocaleString()} грн</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                        <span style="color: #6b6b6b;">Кількість днів:</span>
                        <span style="color: white;" id="modal-days-count">1</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; font-weight: bold; margin-top: 10px; padding-top: 10px; border-top: 1px solid #2a2a2a;">
                        <span style="color: white;">Всього:</span>
                        <span style="color: #e8382f; font-size: 1.2rem;" id="modal-total-price">${car.price.toLocaleString()} грн</span>
                    </div>
                </div>
                
                <div style="display: flex; gap: 10px;">
                    <button onclick="submitBookingForm(${car.id})" class="btn btn-primary" style="flex: 1;">
                        Підтвердити бронювання
                    </button>
                    <button onclick="this.closest('#booking-modal').remove()" class="btn btn-outline" style="flex: 1;">
                        Скасувати
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Додаємо обробники для календаря
        const startDateInput = document.getElementById('modal-start-date');
        const endDateInput = document.getElementById('modal-end-date');
        
        function updatePrice() {
            const start = new Date(startDateInput.value);
            const end = new Date(endDateInput.value);
            const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
            
            if (days > 0) {
                document.getElementById('modal-days-count').textContent = days;
                const total = car.price * days;
                document.getElementById('modal-total-price').textContent = total.toLocaleString() + ' грн';
            }
        }
        
        startDateInput.addEventListener('change', updatePrice);
        endDateInput.addEventListener('change', updatePrice);
    };
    
    // Функція для відправки форми
    window.submitBookingForm = function(carId) {
        const car = cars.find(c => c.id === carId);
        if (!car) return;
        
        const name = document.getElementById('modal-name').value.trim();
        const email = document.getElementById('modal-email').value.trim();
        const phone = document.getElementById('modal-phone').value.trim();
        const startDate = document.getElementById('modal-start-date').value;
        const endDate = document.getElementById('modal-end-date').value;
        
        // Валідація
        if (!name || !email || !phone) {
            alert('Будь ласка, заповніть всі поля');
            return;
        }
        
        if (!email.includes('@')) {
            alert('Введіть коректний email');
            return;
        }
        
        const start = new Date(startDate);
        const end = new Date(endDate);
        const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
        
        if (days <= 0) {
            alert('Дата кінця має бути пізніше дати початку');
            return;
        }
        
        // Створюємо бронювання
        const total = car.price * days;
        
        const newBooking = {
            id: Date.now(),
            carId: car.id,
            carName: car.name,
            days: days,
            total: total,
            startDate: startDate,
            endDate: endDate,
            userName: name,
            status: 'Очікує підтвердження'
        };
        
        bookings.unshift(newBooking);
        car.count--;
        
        // Закриваємо модальне вікно
        const modal = document.getElementById('booking-modal');
        if (modal) modal.remove();
        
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
                <div class="car-img-wrap" onclick="showCarDetails(${car.id})" style="cursor: pointer;">
                    <img src="${getCarImageUrl(car.name)}" alt="${car.name}">
                    <span class="car-badge ${badgeClass}">${badgeText}</span>
                </div>
                <div class="car-info">
                    <h3 class="car-model">${car.name}</h3>
                    <div class="car-specs">
                        <span class="car-spec">⚙️ ${car.transmission}</span>
                        <span class="car-spec">🏷️ ${car.class}</span>
                        <span class="car-spec">📅 ${car.year}</span>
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
                    <div class="car-img-wrap" onclick="showCarDetails(${car.id})" style="cursor: pointer;">
                        <img src="${getCarImageUrl(car.name)}" alt="${car.name}">
                        <span class="car-badge ${badgeClass}">${badgeText}</span>
                    </div>
                    <div class="car-info">
                        <h3 class="car-model">${car.name}</h3>
                        <div class="car-specs">
                            <span class="car-spec">⚙️ ${car.transmission}</span>
                            <span class="car-spec">🏷️ ${car.class}</span>
                            <span class="car-spec">📅 ${car.year}</span>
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
    });

