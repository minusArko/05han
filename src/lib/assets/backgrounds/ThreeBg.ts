import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/Addons.js';


export abstract class ThreeBG {
    
    private w = window.innerWidth;
    private h = window.innerHeight;

    protected scene: THREE.Scene;
    protected camera: THREE.PerspectiveCamera;
    protected renderer: THREE.WebGLRenderer;
    private animationId: number = 0;
    private readonly onResizeBound = () => this.onResize();
    private readonly onThemeChangeBound = () => this.onThemeChange();
    private controls: OrbitControls;

    
    constructor(canvas: HTMLCanvasElement) {
        this.scene = new THREE.Scene;
        this.camera = new THREE.PerspectiveCamera(75, this.w/this.h, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
        this.controls = new OrbitControls(this.camera, document.documentElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;
        this.renderer.setSize(this.w, this.h);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.camera.position.z = 5;
        window.addEventListener('resize', this.onResizeBound);
        window.addEventListener('themechange', this.onThemeChangeBound);
        this.init();
        this.animate();
    }

    protected abstract init(): void;
    protected abstract update(): void;
    protected onThemeChange(): void {};

    protected getThemeColor(variable: string): THREE.Color {
        const value = getComputedStyle(document.body)
        .getPropertyValue(variable)
        .trim();

        return new THREE.Color(value);
    }

    private onResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    private animate() {
        this.animationId = requestAnimationFrame(() => this.animate());
        this.controls.update();
        this.update();
        this.renderer.render(this.scene, this.camera);
    }

    destroy() {
        cancelAnimationFrame(this.animationId);
        window.removeEventListener('resize', this.onResizeBound);
        window.removeEventListener('themechange', this.onThemeChangeBound);
        this.renderer.dispose();
    }
}