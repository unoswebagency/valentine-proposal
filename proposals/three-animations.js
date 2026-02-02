// ========================================
// THREE.JS 3D ANIMATIONS
// ========================================

// Detect if device is mobile
const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 768;

// Performance settings based on device
const PARTICLE_COUNT = isMobile ? 20 : 100;
const HEART_COUNT = isMobile ? 3 : 8;
const ENABLE_COMPLEX_3D = !isMobile && window.WebGLRenderingContext;

// ========================================
// INTRO 3D SCENE
// ========================================
function initIntro3D() {
    const canvas = document.getElementById('intro3DCanvas');
    if (!canvas || !ENABLE_COMPLEX_3D) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: !isMobile
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    camera.position.z = 5;

    // Create 3D hearts
    const hearts = [];
    const heartGeometry = new THREE.SphereGeometry(0.15, isMobile ? 8 : 16, isMobile ? 8 : 16);

    for (let i = 0; i < HEART_COUNT; i++) {
        const material = new THREE.MeshPhongMaterial({
            color: [0xff6b9d, 0xc44569, 0xffd89b][i % 3],
            shininess: 100,
            transparent: true,
            opacity: 0.8
        });

        const heart = new THREE.Mesh(heartGeometry, material);
        heart.position.x = (Math.random() - 0.5) * 8;
        heart.position.y = (Math.random() - 0.5) * 6;
        heart.position.z = (Math.random() - 0.5) * 4;
        heart.userData = {
            speedX: (Math.random() - 0.5) * 0.01,
            speedY: (Math.random() - 0.5) * 0.01,
            speedZ: (Math.random() - 0.5) * 0.01
        };

        scene.add(heart);
        hearts.push(heart);
    }

    // Create particle system
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(PARTICLE_COUNT * 3);

    for (let i = 0; i < PARTICLE_COUNT * 3; i += 3) {
        particlePositions[i] = (Math.random() - 0.5) * 20;
        particlePositions[i + 1] = (Math.random() - 0.5) * 20;
        particlePositions[i + 2] = (Math.random() - 0.5) * 10;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    const particleMaterial = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.05,
        transparent: true,
        opacity: 0.6
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xff6b9d, 1, 100);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    // Mouse interaction
    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    });

    // Animation loop
    function animate() {
        requestAnimationFrame(animate);

        // Rotate hearts
        hearts.forEach(heart => {
            heart.rotation.x += 0.01;
            heart.rotation.y += 0.01;

            // Floating motion
            heart.position.x += heart.userData.speedX;
            heart.position.y += heart.userData.speedY;
            heart.position.z += heart.userData.speedZ;

            // Boundary check
            if (Math.abs(heart.position.x) > 4) heart.userData.speedX *= -1;
            if (Math.abs(heart.position.y) > 3) heart.userData.speedY *= -1;
            if (Math.abs(heart.position.z) > 2) heart.userData.speedZ *= -1;
        });

        // Rotate particles
        particles.rotation.y += 0.001;

        // Mouse interaction
        camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.05;
        camera.position.y += (mouseY * 0.5 - camera.position.y) * 0.05;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
    }

    animate();

    // Handle resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    return {
        scene, camera, renderer, cleanup: () => {
            renderer.dispose();
            hearts.forEach(h => h.geometry.dispose());
            particleGeometry.dispose();
        }
    };
}

// ========================================
// HERO 3D SCENE
// ========================================
function initHero3D() {
    const canvas = document.getElementById('hero3DCanvas');
    if (!canvas || !ENABLE_COMPLEX_3D) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: !isMobile
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    camera.position.z = 5;

    // Create central 3D heart
    const heartShape = new THREE.Shape();
    const x = 0, y = 0;
    heartShape.moveTo(x + 0.5, y + 0.5);
    heartShape.bezierCurveTo(x + 0.5, y + 0.5, x + 0.4, y, x, y);
    heartShape.bezierCurveTo(x - 0.6, y, x - 0.6, y + 0.7, x - 0.6, y + 0.7);
    heartShape.bezierCurveTo(x - 0.6, y + 1.1, x - 0.3, y + 1.54, x + 0.5, y + 1.9);
    heartShape.bezierCurveTo(x + 1.2, y + 1.54, x + 1.6, y + 1.1, x + 1.6, y + 0.7);
    heartShape.bezierCurveTo(x + 1.6, y + 0.7, x + 1.6, y, x + 1.0, y);
    heartShape.bezierCurveTo(x + 0.7, y, x + 0.5, y + 0.5, x + 0.5, y + 0.5);

    const extrudeSettings = {
        depth: 0.3,
        bevelEnabled: true,
        bevelSegments: isMobile ? 2 : 5,
        steps: isMobile ? 1 : 2,
        bevelSize: 0.1,
        bevelThickness: 0.1
    };

    const heartGeometry = new THREE.ExtrudeGeometry(heartShape, extrudeSettings);
    const heartMaterial = new THREE.MeshPhongMaterial({
        color: 0xff6b9d,
        shininess: 100,
        transparent: true,
        opacity: 0.9
    });

    const centralHeart = new THREE.Mesh(heartGeometry, heartMaterial);
    centralHeart.position.set(-0.5, -1, 0);
    centralHeart.scale.set(0.5, 0.5, 0.5);
    scene.add(centralHeart);

    // Create floating geometric shapes
    const geometries = [
        new THREE.TorusGeometry(0.3, 0.1, 8, 16),
        new THREE.OctahedronGeometry(0.3),
        new THREE.IcosahedronGeometry(0.25)
    ];

    const shapes = [];
    for (let i = 0; i < (isMobile ? 3 : 6); i++) {
        const geometry = geometries[i % geometries.length];
        const material = new THREE.MeshPhongMaterial({
            color: [0xffd89b, 0xc44569, 0xff9a76][i % 3],
            shininess: 80,
            transparent: true,
            opacity: 0.7
        });

        const shape = new THREE.Mesh(geometry, material);
        shape.position.x = (Math.random() - 0.5) * 6;
        shape.position.y = (Math.random() - 0.5) * 4;
        shape.position.z = (Math.random() - 0.5) * 3;
        shape.userData = {
            speedX: (Math.random() - 0.5) * 0.005,
            speedY: (Math.random() - 0.5) * 0.005
        };

        scene.add(shape);
        shapes.push(shape);
    }

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0xff6b9d, 1, 100);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xffd89b, 0.8, 100);
    pointLight2.position.set(-5, -5, 5);
    scene.add(pointLight2);

    // Mouse interaction
    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    });

    // Animation loop
    let time = 0;
    function animate() {
        requestAnimationFrame(animate);
        time += 0.01;

        // Rotate and pulse central heart
        centralHeart.rotation.y += 0.005;
        centralHeart.scale.set(
            0.5 + Math.sin(time) * 0.05,
            0.5 + Math.sin(time) * 0.05,
            0.5 + Math.sin(time) * 0.05
        );

        // Animate floating shapes
        shapes.forEach((shape, index) => {
            shape.rotation.x += 0.01;
            shape.rotation.y += 0.01;

            shape.position.x += shape.userData.speedX;
            shape.position.y += shape.userData.speedY;
            shape.position.y += Math.sin(time + index) * 0.002;

            if (Math.abs(shape.position.x) > 3) shape.userData.speedX *= -1;
            if (Math.abs(shape.position.y) > 2) shape.userData.speedY *= -1;
        });

        // Mouse interaction
        camera.position.x += (mouseX * 0.3 - camera.position.x) * 0.05;
        camera.position.y += (mouseY * 0.3 - camera.position.y) * 0.05;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
    }

    animate();

    // Handle resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    return { scene, camera, renderer };
}

// ========================================
// INITIALIZATION
// ========================================
let intro3D, hero3D;

// Initialize intro 3D when intro container is shown
document.addEventListener('DOMContentLoaded', () => {
    const introContainer = document.getElementById('introContainer');
    const mainContent = document.getElementById('mainContent');

    // Observe when intro is shown
    const introObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.attributeName === 'class') {
                const isHidden = introContainer.classList.contains('hidden');
                if (!isHidden && !intro3D) {
                    setTimeout(() => {
                        intro3D = initIntro3D();
                    }, 100);
                }
            }
        });
    });

    if (introContainer) {
        introObserver.observe(introContainer, { attributes: true });
    }

    // Observe when main content is shown
    const mainObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.attributeName === 'class') {
                const isHidden = mainContent.classList.contains('hidden');
                if (!isHidden && !hero3D) {
                    setTimeout(() => {
                        hero3D = initHero3D();
                    }, 100);
                }
            }
        });
    });

    if (mainContent) {
        mainObserver.observe(mainContent, { attributes: true });
    }
});

console.log('💕 3D Animations Loaded! Device:', isMobile ? 'Mobile' : 'Desktop', 'WebGL:', ENABLE_COMPLEX_3D);
