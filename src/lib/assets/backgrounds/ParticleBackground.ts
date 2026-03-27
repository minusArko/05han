import * as THREE from 'three';
import { ThreeBG } from './ThreeBg';

export class ParticleBackground extends ThreeBG {

    declare private particles: THREE.Points;

    protected init(): void {
        const geometry = new THREE.BufferGeometry();
        const count = 2000;
        const positions = new Float32Array(count * 20);
        for (let i = 0; i < count * 3; i++) {
            positions[i] = (Math.random() - 0.5) * 20;
        }
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const material = new THREE.PointsMaterial({ color: this.getThemeColor('--border'), size: 0.03 });
        this.particles = new THREE.Points(geometry, material);
        this.scene.add(this.particles);

        
    }

    protected onThemeChange(): void {
        (this.particles.material as THREE.PointsMaterial).color.set(
            this.getThemeColor('--border')
        );
    }
    
    protected update(): void {
        this.particles.rotation.y += 0.002;
        this.particles.rotation.x += 0.001;

    }

}