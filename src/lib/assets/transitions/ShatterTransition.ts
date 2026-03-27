import * as THREE from 'three';

function easeIn(t: number): number {
    return t * t;
}

function easeOut(t: number): number {
    return t * (2 - t);
}

interface Shard {
    mesh: THREE.Mesh;
    edges: THREE.LineSegments;
    velocity: THREE.Vector3;
    angularVelocity: THREE.Euler
}

export class ShatterTransition {
    private renderer: THREE.WebGLRenderer;
    private scene: THREE.Scene;
    private camera: THREE.OrthographicCamera
    private shards: Shard[] = [];
    private rafId = 0;
    private clearColor: THREE.Color;


    constructor(renderer: THREE.WebGLRenderer, clearColor: THREE.Color) {
        this.renderer = renderer;
        this.clearColor = clearColor;
        const width = window.innerWidth;
        const height = window.innerHeight;
        this.scene = new THREE.Scene();
        this.camera = new THREE.OrthographicCamera(0, width, height, 0, -1000, 1000);
    }
}