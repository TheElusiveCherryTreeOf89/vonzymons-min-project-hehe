let scene, camera, renderer, objects3D = [];
let mouseX = 0, mouseY = 0;

function initThreeJS() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 50;
    
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    document.getElementById('threejs-canvas').appendChild(renderer.domElement);
    
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const iconCount = isMobile ? 15 : 30;
    
    const textureLoader = new THREE.TextureLoader();
    const iconPaths = [
        'crown.png',
        'crown2.png',
        'roses.png',
        'psi-pink.png',
        'psi-purple.png',
        'psi-black.png',
        'rose-flower.png',
        'roses-flower.png'
    ];
    
    iconPaths.forEach(iconPath => {
        textureLoader.load(iconPath, (texture) => {
            for (let i = 0; i < iconCount; i++) {
                const size = 2 + Math.random() * 5;
                const geometry = new THREE.PlaneGeometry(size, size);
                
                const material = new THREE.MeshBasicMaterial({
                    map: texture,
                    transparent: true,
                    opacity: 0.7 + Math.random() * 0.3,
                    side: THREE.DoubleSide,
                    depthWrite: false
                });
                
                const mesh = new THREE.Mesh(geometry, material);
                
                mesh.position.x = (Math.random() - 0.5) * 150;
                mesh.position.y = (Math.random() - 0.5) * 150;
                mesh.position.z = (Math.random() - 0.5) * 120;
                
                mesh.rotation.set(
                    Math.random() * Math.PI * 2,
                    Math.random() * Math.PI * 2,
                    Math.random() * Math.PI * 2
                );
                
                mesh.userData = {
                    speedX: (Math.random() - 0.5) * 0.08,
                    speedY: (Math.random() - 0.5) * 0.08,
                    speedZ: (Math.random() - 0.5) * 0.05,
                    rotationSpeedX: (Math.random() - 0.5) * 0.03,
                    rotationSpeedY: (Math.random() - 0.5) * 0.03,
                    rotationSpeedZ: (Math.random() - 0.5) * 0.03,
                    floatOffset: Math.random() * Math.PI * 2,
                    floatSpeed: 0.5 + Math.random() * 1.5,
                    pulseSpeed: 0.02 + Math.random() * 0.03,
                    pulseOffset: Math.random() * Math.PI * 2
                };
                
                scene.add(mesh);
                objects3D.push(mesh);
            }
            
            console.log(`Loaded ${iconPath} - Created ${iconCount} instances`);
        }, undefined, (error) => {
            console.error(`Error loading ${iconPath}:`, error);
        });
    });
    
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.0);
    scene.add(ambientLight);
    
    const light1 = new THREE.PointLight(0xff00ff, 0.8, 150);
    light1.position.set(50, 50, 60);
    scene.add(light1);
    
    const light2 = new THREE.PointLight(0x00ffff, 0.8, 150);
    light2.position.set(-50, -50, 60);
    scene.add(light2);
    
    const light3 = new THREE.PointLight(0xffaa00, 0.6, 150);
    light3.position.set(0, 50, 30);
    scene.add(light3);
    
    const light4 = new THREE.PointLight(0xff0099, 0.6, 150);
    light4.position.set(50, -50, 30);
    scene.add(light4);
    
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    });
    
    document.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) {
            mouseX = (e.touches[0].clientX / window.innerWidth) * 2 - 1;
            mouseY = -(e.touches[0].clientY / window.innerHeight) * 2 + 1;
        }
    }, { passive: true });
    
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });
    
    animateThreeJS();
}

let time = 0;
function animateThreeJS() {
    requestAnimationFrame(animateThreeJS);
    time += 0.01;
    
    objects3D.forEach((object, index) => {
        object.position.x += object.userData.speedX;
        object.position.y += object.userData.speedY;
        object.position.z += object.userData.speedZ;
        
        const floatAmount = Math.sin(time * object.userData.floatSpeed + object.userData.floatOffset) * 0.8;
        object.position.y += floatAmount * 0.05;
        
        const waveAmount = Math.cos(time * 0.7 + object.userData.floatOffset) * 0.5;
        object.position.x += waveAmount * 0.03;
        
        const pulseScale = 1 + Math.sin(time * object.userData.pulseSpeed + object.userData.pulseOffset) * 0.2;
        object.scale.set(pulseScale, pulseScale, 1);
        
        object.rotation.x += object.userData.rotationSpeedX;
        object.rotation.y += object.userData.rotationSpeedY;
        object.rotation.z += object.userData.rotationSpeedZ;
        
        const distanceToMouseX = object.position.x - mouseX * 40;
        const distanceToMouseY = object.position.y - mouseY * 40;
        const distance = Math.sqrt(distanceToMouseX * distanceToMouseX + distanceToMouseY * distanceToMouseY);
        
        if (distance < 30) {
            const force = (30 - distance) / 30;
            object.position.x += (distanceToMouseX / distance) * force * 0.8;
            object.position.y += (distanceToMouseY / distance) * force * 0.8;
            object.rotation.z += force * 0.05;
        }
        
        if (object.position.x > 80) object.position.x = -80;
        if (object.position.x < -80) object.position.x = 80;
        if (object.position.y > 80) object.position.y = -80;
        if (object.position.y < -80) object.position.y = 80;
        if (object.position.z > 60) object.position.z = -60;
        if (object.position.z < -60) object.position.z = 60;
        
        if (index % 3 === 0) {
            object.material.opacity = 0.5 + Math.sin(time * 2 + object.userData.pulseOffset) * 0.3;
        }
    });
    
    camera.position.x = Math.sin(time * 0.2) * 3;
    camera.position.y = Math.cos(time * 0.3) * 2;
    camera.lookAt(0, 0, 0);
    
    renderer.render(scene, camera);
}

initThreeJS();

// ===== P5.JS ASCII PORTRAIT - BETTER RESEMBLANCE + TYPEWRITER =====
let characters = 'IREALLYLIKEYOUANDIHOPEYOUDESERVEALLOFTHEGOODTHINGSINLIFETHATYOUALWAYSWANTED';
let particles = [];
let img;
let imgLoaded = false;

// Typewriter effect variables
let typewriterProgress = 0;
let typewriterDuration = 7000; // 7 seconds
let typewriterStartTime = 0;
let typewriterComplete = false;

function preload() {
    img = loadImage('silhouette.png');
}

function setup() {
    if (!window.asciiAnimationReady) {
        setTimeout(setup, 100);
        return;
    }
    
    let isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    let imgAspectRatio = img.width / img.height;
    let canvasWidth, canvasHeight;
    
    if (isMobile) {
        let targetWidth = windowWidth * 0.90;
        canvasHeight = targetWidth / imgAspectRatio;
        canvasWidth = targetWidth;
        let scaleFactor = 2.0;
        canvasWidth *= scaleFactor;
        canvasHeight *= scaleFactor;
    } else {
        let maxWidth = min(windowWidth * 0.75, 1500);
        let maxHeight = windowHeight * 0.88;
        
        if (maxWidth / imgAspectRatio <= maxHeight) {
            canvasWidth = maxWidth;
            canvasHeight = maxWidth / imgAspectRatio;
        } else {
            canvasHeight = maxHeight;
            canvasWidth = maxHeight * imgAspectRatio;
        }
    }
    
    img.resize(floor(canvasWidth), floor(canvasHeight));
    
    let canvas = createCanvas(img.width, img.height);
    canvas.parent('canvas-wrapper');
    
    let baseTextSize;
    if (isMobile) {
        baseTextSize = max(11, floor(min(img.width, img.height) / 68));
    } else {
        baseTextSize = max(12, floor(min(img.width, img.height) / 72));
    }
    
    textSize(baseTextSize);
    textAlign(CENTER, CENTER);
    frameRate(30);
    
    img.loadPixels();
    
    let spacing;
    if (isMobile) {
        spacing = max(7, floor(min(img.width, img.height) / 130));
    } else {
        spacing = max(8, floor(min(img.width, img.height) / 140));
    }
    
    for (let x = 0; x < img.width; x += spacing) {
        for (let y = 0; y < img.height; y += spacing) {
            let index = (x + y * img.width) * 4;
            let r = img.pixels[index];
            let g = img.pixels[index + 1];
            let b = img.pixels[index + 2];
            let a = img.pixels[index + 3];
            
            if (a > 10) {
                particles.push({
                    x: x,
                    y: y,
                    char: randomChar(),
                    r: r,
                    g: g,
                    b: b,
                    a: a,
                    index: particles.length
                });
            }
        }
    }
    
    imgLoaded = true;
    typewriterStartTime = millis();
    
    console.log(`✅ Canvas: ${width}x${height}, Particles: ${particles.length}, Font: ${baseTextSize}px, Spacing: ${spacing}px (BETTER DETAIL)`);
}

function draw() {
    background(18, 18, 22);
    
    if (!imgLoaded) {
        fill(255);
        textAlign(CENTER, CENTER);
        text('Loading...', width/2, height/2);
        return;
    }
    
    if (!typewriterComplete) {
        let elapsed = millis() - typewriterStartTime;
        typewriterProgress = constrain(elapsed / typewriterDuration, 0, 1);
        
        if (typewriterProgress >= 1) {
            typewriterComplete = true;
        }
    }
    
    let particlesToShow = floor(particles.length * typewriterProgress);
    
    noStroke();
    
    for (let i = 0; i < particlesToShow; i++) {
        let p = particles[i];
        
        if (typewriterComplete && frameCount % 20 === 0) {
            p.char = randomChar();
        }
        
        let fadeIn = 1;
        if (i === particlesToShow - 1 && !typewriterComplete) {
            fadeIn = (typewriterProgress * particles.length) % 1;
        }
        
        fill(p.r, p.g, p.b, p.a * fadeIn);
        text(p.char, p.x, p.y);
    }
}

function randomChar() {
    return characters.charAt(floor(random(characters.length)));
}

function mouseWheel(event) {
    return true;
}

function touchStarted() {
    return true;
}

function touchMoved() {
    return true;
}

function touchEnded() {
    return true;
}