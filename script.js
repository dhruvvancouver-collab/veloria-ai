document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Three.js 3D Background Initialization ---
    const initThreeJS = () => {
        const canvas = document.getElementById('bg-canvas');
        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.z = 5;

        // 3D/4D/5D Floating Objects (Cubes, Spheres, Toruses)
        const geometries = [
            new THREE.IcosahedronGeometry(1, 0),
            new THREE.TorusKnotGeometry(0.7, 0.2, 100, 16),
            new THREE.OctahedronGeometry(1, 0)
        ];
        
        const material = new THREE.MeshPhongMaterial({
            color: 0x7c3aed, // Velvet Purple
            wireframe: true,
            transparent: true,
            opacity: 0.25,
            shininess: 100
        });

        const objects = [];
        for (let i = 0; i < 15; i++) {
            const mesh = new THREE.Mesh(geometries[Math.floor(Math.random() * geometries.length)], material);
            mesh.position.set(
                (Math.random() - 0.5) * 15,
                (Math.random() - 0.5) * 15,
                (Math.random() - 0.5) * 15
            );
            mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
            scene.add(mesh);
            objects.push({
                mesh,
                rotationSpeed: {
                    x: (Math.random() - 0.5) * 0.005,
                    y: (Math.random() - 0.5) * 0.005
                },
                floatSpeed: Math.random() * 0.001
            });
        }

        const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
        scene.add(ambientLight);
        const pointLight = new THREE.PointLight(0x7c3aed, 2);
        pointLight.position.set(5, 5, 5);
        scene.add(pointLight);

        const animate = () => {
            requestAnimationFrame(animate);
            objects.forEach(obj => {
                obj.mesh.rotation.x += obj.rotationSpeed.x;
                obj.mesh.rotation.y += obj.rotationSpeed.y;
                obj.mesh.position.y += Math.sin(Date.now() * 0.001) * obj.floatSpeed;
            });
            renderer.render(scene, camera);
        };

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });

        animate();
    };

    try {
        initThreeJS();
    } catch (e) {
        console.error("Three.js initialization failed:", e);
    }

    // --- 2. Chart.js with Stable Growth Animation ---
    const ctx = document.getElementById('mainChart').getContext('2d');
    const fillGradient = ctx.createLinearGradient(0, 0, 0, 400);
    fillGradient.addColorStop(0, 'rgba(124, 58, 237, 0.4)');
    fillGradient.addColorStop(0.5, 'rgba(30, 64, 175, 0.2)');
    fillGradient.addColorStop(1, 'rgba(30, 64, 175, 0.0)');

    const sentimentData = [1200, 3100, 2400, 5800, 8200, 14000];
    const competitorData = [2100, 2800, 3500, 4200, 4800, 5100];
    
    const mainChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
            datasets: [
                {
                    label: 'Market Sentiment',
                    data: [0, 0, 0, 0, 0, 0],
                    borderColor: '#7c3aed', // Velvet Purple
                    backgroundColor: fillGradient,
                    borderWidth: 4,
                    pointBackgroundColor: '#fff',
                    pointBorderColor: '#7c3aed',
                    pointRadius: 4,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'Competitor Volume',
                    data: [0, 0, 0, 0, 0, 0],
                    borderColor: '#1e40af', // Royal Navy
                    borderDash: [5, 5],
                    borderWidth: 2,
                    pointRadius: 0,
                    fill: false,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: {
                duration: 2500,
                easing: 'easeOutQuart'
            },
            plugins: {
                legend: { 
                    display: true,
                    position: 'top',
                    labels: {
                        color: '#64748b',
                        font: { family: "'DM Sans', sans-serif", size: 11 }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    titleColor: '#0f172a',
                    bodyColor: '#0f172a',
                    borderColor: '#4f46e5',
                    borderWidth: 1,
                    padding: 12
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(0,0,0,0.03)' },
                    ticks: { color: '#64748b' }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: '#64748b' }
                }
            }
        }
    });

    // Intersection Observer to trigger growth ONLY once it scrolls into view
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            mainChart.data.datasets[0].data = sentimentData;
            mainChart.data.datasets[1].data = competitorData;
            mainChart.update();
            observer.disconnect(); 
        }
    }, { threshold: 0.1 });

    observer.observe(document.getElementById('mainChart'));

    // --- 3. Stat Count-Up Animations ---
    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            obj.innerHTML = value.toLocaleString();
            if (progress < 1) window.requestAnimationFrame(step);
        };
        window.requestAnimationFrame(step);
    }

    const valueEls = document.querySelectorAll('.stat-value');
    if (valueEls.length >= 3) {
        animateValue(valueEls[0], 0, 142850, 2000);
        animateValue(valueEls[1], 0, 8, 1500);
        // Decimal value handles manually or simplified
        valueEls[2].innerHTML = "94.2%";
    }

    // --- 4. Automation Simulation ---
    const runBtn = document.getElementById('btn-run-automation');
    const loadingOverlay = document.getElementById('loading-overlay');

    if (runBtn) {
        runBtn.addEventListener('click', () => {
            loadingOverlay.style.display = 'flex';
            setTimeout(() => {
                // Simulate strategy shift
                mainChart.data.datasets[0].data = [1200, 3100, 4500, 8000, 12000, 24000];
                mainChart.data.datasets[1].data = [2100, 2500, 2200, 1800, 1500, 1200]; // Competitors losing share
                mainChart.update();
                
                // Update stats
                if(valueEls[1]) animateValue(valueEls[1], 8, 3, 1000); // Fewer alerts as strategy optimizes
                
                loadingOverlay.style.display = 'none';
                runBtn.innerHTML = "Strategy Active ✓";
                runBtn.style.background = "linear-gradient(135deg, #00ff88, #4f46e5)";
            }, 2500);
        });
    }

});
