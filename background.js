import LiquidBackground from 'https://cdn.jsdelivr.net/npm/threejs-components@0.0.22/build/backgrounds/liquid1.min.js';

const canvas = document.getElementById('canvas');

if (canvas) {
    const app = LiquidBackground(canvas);
    
    app.loadImage('https://assets.codepen.io/33787/liquid.webp');
    app.liquidPlane.material.metalness = 0.4;
    app.liquidPlane.material.roughness = 0.6;
    app.liquidPlane.uniforms.displacementScale.value = 2.5;
    app.setRain(false);
}
