// Глобальные переменные
let scene, camera, renderer, controls;
let sun, planets = [];
let timeSpeed = 1.0;
let isPaused = false;

// Параметры планет
const planetData = [
    { name: "Меркурий", radius: 2, distance: 30, speed: 4.74, color: 0xA9A9A9 },
    { name: "Венера", radius: 3.5, distance: 45, speed: 3.50, color: 0xFFC649 },
    { name: "Земля", radius: 4, distance: 65, speed: 2.98, color: 0x6B93D6 },
    { name: "Марс", radius: 3, distance: 85, speed: 2.41, color: 0xC1440E }
];

// Инициализация сцены
function init() {
    // Создаем сцену
    scene = new THREE.Scene();

    // Создаем камеру
    camera = new THREE.PerspectiveCamera(
        60,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.set(0, 80, 150);

    // Создаем рендерер
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    document.getElementById('canvas-container').appendChild(renderer.domElement);

    // Добавляем OrbitControls
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 50;
    controls.maxDistance = 400;

    // Создаем звездное поле
    createStars();

    // Создаем Солнце
    createSun();

    // Создаем планеты
    createPlanets();

    // Обработчик изменения размера окна
    window.addEventListener('resize', onWindowResize, false);

    // Настраиваем элементы управления
    setupControls();

    // Запускаем анимацию
    animate();
}

// Создание звездного поля
function createStars() {
    const starsGeometry = new THREE.BufferGeometry();
    const starsMaterial = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.5,
        transparent: true,
        opacity: 0.8
    });

    const starsVertices = [];
    for (let i = 0; i < 5000; i++) {
        const x = (Math.random() - 0.5) * 1000;
        const y = (Math.random() - 0.5) * 1000;
        const z = (Math.random() - 0.5) * 1000;
        starsVertices.push(x, y, z);
    }

    starsGeometry.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(starsVertices, 3)
    );

    const stars = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(stars);
}

// Создание Солнца
function createSun() {
    const sunGeometry = new THREE.SphereGeometry(12, 32, 32);
    const sunMaterial = new THREE.MeshBasicMaterial({
        color: 0xFFFF00,
        emissive: 0xFFFF00
    });
    sun = new THREE.Mesh(sunGeometry, sunMaterial);
    
    // Добавляем свечение вокруг Солнца
    const glowGeometry = new THREE.SphereGeometry(15, 32, 32);
    const glowMaterial = new THREE.MeshBasicMaterial({
        color: 0xFFA500,
        transparent: true,
        opacity: 0.3
    });
    const glow = new THREE.Mesh(glowGeometry, glowMaterial);
    sun.add(glow);

    // Добавляем точечный свет от Солнца
    const sunLight = new THREE.PointLight(0xFFFFFF, 2, 300);
    sun.add(sunLight);

    scene.add(sun);
}

// Создание планет
function createPlanets() {
    planetData.forEach(data => {
        // Создаем орбиту
        const orbitGeometry = new THREE.RingGeometry(
            data.distance - 0.2,
            data.distance + 0.2,
            64
        );
        const orbitMaterial = new THREE.MeshBasicMaterial({
            color: 0xffffff,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.3
        });
        const orbit = new THREE.Mesh(orbitGeometry, orbitMaterial);
        orbit.rotation.x = Math.PI / 2;
        scene.add(orbit);

        // Создаем планету
        const planetGeometry = new THREE.SphereGeometry(data.radius, 32, 32);
        const planetMaterial = new THREE.MeshStandardMaterial({
            color: data.color,
            roughness: 0.8,
            metalness: 0.2
        });
        const planet = new THREE.Mesh(planetGeometry, planetMaterial);
        
        // Сохраняем данные для анимации
        planet.userData = {
            distance: data.distance,
            speed: data.speed,
            angle: Math.random() * Math.PI * 2
        };

        scene.add(planet);
        planets.push(planet);
    });
}

// Настройка элементов управления
function setupControls() {
    const btnSlower = document.getElementById('btn-slower');
    const btnPause = document.getElementById('btn-pause');
    const btnFaster = document.getElementById('btn-faster');
    const speedSlider = document.getElementById('speed-slider');
    const speedValue = document.getElementById('speed-value');

    btnSlower.addEventListener('click', () => {
        timeSpeed = Math.max(0, timeSpeed - 0.5);
        speedSlider.value = timeSpeed;
        speedValue.textContent = timeSpeed.toFixed(1);
    });

    btnFaster.addEventListener('click', () => {
        timeSpeed = Math.min(5, timeSpeed + 0.5);
        speedSlider.value = timeSpeed;
        speedValue.textContent = timeSpeed.toFixed(1);
    });

    btnPause.addEventListener('click', () => {
        isPaused = !isPaused;
        btnPause.textContent = isPaused ? '▶️ Старт' : '⏸️ Пауза';
    });

    speedSlider.addEventListener('input', (e) => {
        timeSpeed = parseFloat(e.target.value);
        speedValue.textContent = timeSpeed.toFixed(1);
    });
}

// Обработка изменения размера окна
function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// Анимация
function animate() {
    requestAnimationFrame(animate);

    if (!isPaused) {
        // Вращение планет вокруг Солнца
        planets.forEach(planet => {
            planet.userData.angle += planet.userData.speed * 0.005 * timeSpeed;
            planet.position.x = Math.cos(planet.userData.angle) * planet.userData.distance;
            planet.position.z = Math.sin(planet.userData.angle) * planet.userData.distance;
            
            // Вращение планеты вокруг своей оси
            planet.rotation.y += 0.01;
        });

        // Вращение Солнца
        sun.rotation.y += 0.002;
    }

    controls.update();
    renderer.render(scene, camera);
}

// Запуск приложения
init();
