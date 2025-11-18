import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'

console.log(OrbitControls);
//Создаем сцену
const scene = new THREE.Scene()


//создаем геометрию куба (ширина(x), высота(y), глубина(z))
const cubeGeometry = new THREE.BoxGeometry(1, 1, 1);


//Создаем материал (Внешний вид)
const cubeMaterial = new THREE.MeshBasicMaterial({ color: 'red' })

const cubeMesh = new THREE.Mesh(cubeGeometry, cubeMaterial)

//добавляем Mesh в сцену
scene.add(cubeMesh);

//добавляем камеру
const camera = new THREE.PerspectiveCamera(
	75,
	window.innerWidth / window.innerHeight,
	.1,
	30
)

camera.position.z = 2

scene.add(camera)

const canvas = document.querySelector('.threejs')

const renderer = new THREE.WebGLRenderer({
	canvas: canvas
})
// renderer.setSize(400, 200)
renderer.setSize(window.innerWidth, window.innerHeight)
// renderer.render(scene, camera)

const controls = new OrbitControls(camera, canvas)

controls.enableDamping = true
controls.autoRotate = true

const animate = () => {
	controls.update();
	renderer.render(scene, camera);

	window.requestAnimationFrame(animate)
}

animate()


