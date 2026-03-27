import * as THREE from 'three';
import { ThreeBG } from './ThreeBg';
import { ImprovedNoise } from 'three/examples/jsm/Addons.js';

export class IcosahedronNoise extends ThreeBG {

    declare private mesh : THREE.Mesh;

    protected init(): void {
        const geometry = new THREE.IcosahedronGeometry(1,2);
        
        const material = new THREE.ShaderMaterial({
            wireframe: true,
            uniforms: {
                uTime: {value : 0},
                uColor: { value: this.getThemeColor('--border')}
            },
            vertexShader: `
                uniform float uTime;

                void main() {
                    vec3 pos = position;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
                }
            `,
            fragmentShader: `
                uniform vec3 uColor;

                void main() {
                    gl_FragColor = vec4(uColor, 1.0);
                }
            `
        })
        
        this.mesh = new THREE.Mesh(geometry, material);
        this.scene.add(this.mesh); 
        this.mesh.position.set(.4,-.4,0);
    }

    protected onThemeChange(): void {
        (this.mesh.material as THREE.MeshBasicMaterial).color.
            set(this.getThemeColor('--border'));    
    }

    protected update(): void {
        this.mesh.rotation.y += 0.001;
        (this.mesh.material as THREE.ShaderMaterial).uniforms.uTime.value += 0.01;


    }

}