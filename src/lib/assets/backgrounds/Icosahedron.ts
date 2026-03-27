import * as THREE from 'three';
import { ThreeBG } from './ThreeBg';
import { ImprovedNoise } from 'three/examples/jsm/Addons.js';

export class Icosahedron extends ThreeBG {

    declare private mesh : THREE.Mesh;
    declare private points : THREE.Points;

    protected init(): void {
        const geometry = new THREE.IcosahedronGeometry(1,2);
        const wireMat = new THREE.MeshBasicMaterial({
            color: this.getThemeColor('--border'),
            wireframe : true
        })
        
        
        this.mesh = new THREE.Mesh(geometry, wireMat);
        this.scene.add(this.mesh); 
        this.mesh.position.set(.4,-.4,0);
        this.camera.position.set(0,0,1);
    }

    protected onThemeChange(): void {
        (this.mesh.material as THREE.MeshBasicMaterial).color.
            set(this.getThemeColor('--border'));    
    }

    protected update(): void {
        this.mesh.rotation.y += 0.001;
    }

}