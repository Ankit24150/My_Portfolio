import { useEffect, useRef } from "react";
import * as THREE from "three";

const LAND_MASSES = [
  { latitude: 51, longitude: 0, width: 24, height: 13 },
  { latitude: 20, longitude: 78, width: 20, height: 24 },
  { latitude: 35, longitude: -100, width: 30, height: 20 },
  { latitude: -15, longitude: -60, width: 24, height: 29 },
  { latitude: -25, longitude: 135, width: 22, height: 14 },
  { latitude: 5, longitude: 20, width: 28, height: 27 },
];

function addLandPoints(points, { latitude, longitude, width, height }) {
  for (let lat = latitude - height; lat <= latitude + height; lat += 2.8) {
    for (let lon = longitude - width; lon <= longitude + width; lon += 2.8) {
      const edgeX = Math.abs(lon - longitude) / width;
      const edgeY = Math.abs(lat - latitude) / height;
      const noise = Math.sin(lon * 0.31 + lat * 0.17) * 0.16;
      if (edgeX + edgeY + noise < 1.03) points.push([lat, lon]);
    }
  }
}

function toVector(latitude, longitude, radius) {
  const phi = (90 - latitude) * (Math.PI / 180);
  const theta = (longitude + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

function createSurfacePoints(radius) {
  const points = [];
  for (let latitude = -86; latitude <= 86; latitude += 5) {
    for (let longitude = -180; longitude < 180; longitude += 5) {
      points.push(toVector(latitude, longitude, radius));
    }
  }
  return points;
}

export default function EarthGlobe() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(0, 0.05, 3.4);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const earth = new THREE.Group();
    earth.rotation.x = -0.18;
    scene.add(earth);

    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(1, 64, 64),
      new THREE.MeshBasicMaterial({ color: 0x090d16, transparent: true, opacity: 0.96 }),
    );
    earth.add(sphere);

    const grid = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.SphereGeometry(1.006, 18, 10)),
      new THREE.LineBasicMaterial({ color: 0x65749b, transparent: true, opacity: 0.22 }),
    );
    earth.add(grid);

    const surfaceGeometry = new THREE.BufferGeometry();
    surfaceGeometry.setFromPoints(createSurfacePoints(1.009));
    const surface = new THREE.Points(
      surfaceGeometry,
      new THREE.PointsMaterial({ color: 0xc3d0ff, size: 0.012, transparent: true, opacity: 0.3 }),
    );
    earth.add(surface);

    const landPoints = [];
    LAND_MASSES.forEach((mass) => addLandPoints(landPoints, mass));
    const landGeometry = new THREE.BufferGeometry();
    landGeometry.setFromPoints(landPoints.map(([lat, lon]) => toVector(lat, lon, 1.014)));
    const land = new THREE.Points(
      landGeometry,
      new THREE.PointsMaterial({ color: 0x8ea9ff, size: 0.028, transparent: true, opacity: 0.9 }),
    );
    earth.add(land);

    const atmosphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.08, 48, 48),
      new THREE.MeshBasicMaterial({ color: 0x738cff, transparent: true, opacity: 0.09, side: THREE.BackSide }),
    );
    earth.add(atmosphere);

    const resize = () => {
      const width = mount.clientWidth || 300;
      const height = mount.clientHeight || 240;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(mount);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frameId;
    const animate = () => {
      if (!reducedMotion) earth.rotation.y += 0.0035;
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      landGeometry.dispose();
      sphere.geometry.dispose();
      sphere.material.dispose();
      grid.geometry.dispose();
      grid.material.dispose();
      surfaceGeometry.dispose();
      surface.material.dispose();
      land.material.dispose();
      atmosphere.geometry.dispose();
      atmosphere.material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="earth-globe" ref={mountRef} aria-label="Rotating 3D Earth" role="img" />;
}
