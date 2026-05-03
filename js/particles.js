/* ==========================================
   THREE.JS AMBIENT GOLDEN PARTICLE SYSTEM
   ========================================== */

function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Particle system
  const particlesCount = 1200;
  const posArray = new Float32Array(particlesCount * 3);
  const velocities = new Float32Array(particlesCount * 3);
  const sizes = new Float32Array(particlesCount);

  for (let i = 0; i < particlesCount; i++) {
    const i3 = i * 3;
    posArray[i3]     = (Math.random() - 0.5) * 20;
    posArray[i3 + 1] = (Math.random() - 0.5) * 20;
    posArray[i3 + 2] = (Math.random() - 0.5) * 15;

    velocities[i3]     = (Math.random() - 0.5) * 0.003;
    velocities[i3 + 1] = Math.random() * 0.005 + 0.002;
    velocities[i3 + 2] = (Math.random() - 0.5) * 0.002;

    sizes[i] = Math.random() * 3 + 0.5;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
  geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

  // Create circular particle texture
  const particleCanvas = document.createElement('canvas');
  particleCanvas.width = 64;
  particleCanvas.height = 64;
  const ctx = particleCanvas.getContext('2d');
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, 'rgba(200, 169, 126, 1)');
  gradient.addColorStop(0.3, 'rgba(200, 169, 126, 0.6)');
  gradient.addColorStop(1, 'rgba(200, 169, 126, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);
  
  const texture = new THREE.CanvasTexture(particleCanvas);

  const material = new THREE.PointsMaterial({
    size: 0.12,
    map: texture,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    opacity: 0.7,
    color: 0xc8a97e,
    sizeAttenuation: true
  });

  const points = new THREE.Points(geometry, material);
  scene.add(points);

  camera.position.z = 8;

  // Mouse tracking for parallax
  let mouseX = 0, mouseY = 0;
  let targetX = 0, targetY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  // Animation loop
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    
    const elapsed = clock.getElapsedTime();
    const positions = points.geometry.attributes.position.array;

    for (let i = 0; i < particlesCount; i++) {
      const i3 = i * 3;

      // Floating drift
      positions[i3]     += velocities[i3] + Math.sin(elapsed * 0.3 + i * 0.01) * 0.001;
      positions[i3 + 1] += velocities[i3 + 1];
      positions[i3 + 2] += velocities[i3 + 2];

      // Reset particles that float too high
      if (positions[i3 + 1] > 10) {
        positions[i3 + 1] = -10;
        positions[i3] = (Math.random() - 0.5) * 20;
      }
    }

    points.geometry.attributes.position.needsUpdate = true;

    // Smooth mouse parallax
    targetX += (mouseX - targetX) * 0.02;
    targetY += (mouseY - targetY) * 0.02;
    points.rotation.y = targetX * 0.1;
    points.rotation.x = -targetY * 0.05;

    // Gentle overall rotation
    points.rotation.z = elapsed * 0.02;

    renderer.render(scene, camera);
  }

  animate();

  // Handle resize
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}
