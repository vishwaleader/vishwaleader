"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HeroGlobeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let rafId = 0;
    let disposed = false;

    const signalHeroReady = () => {
      if (disposed) return;
      window.dispatchEvent(new CustomEvent("vl-hero-ready"));
    };

    try {
      const scene = new THREE.Scene();
      scene.background = null;

      const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 1000);
      camera.position.set(0, 0, 3.75);

      const renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      // Lighting
      const ambient = new THREE.AmbientLight(0x6078a8, 1.35);
      scene.add(ambient);

      const sun = new THREE.DirectionalLight(0xffffff, 2.1);
      sun.position.set(5, 3, 5);
      scene.add(sun);

      const fill = new THREE.DirectionalLight(0x88bbff, 1.0);
      fill.position.set(-5, 0, 4);
      scene.add(fill);

      // LoadingManager to notify preloader once all textures are ready & rendered
      const loadingManager = new THREE.LoadingManager();
      const maxAnisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());

      const textureLoader = new THREE.TextureLoader(loadingManager);
      const earthMap = textureLoader.load("/assets/textures/earth_atmos_2048.jpg");
      earthMap.anisotropy = maxAnisotropy;
      const earthSpec = textureLoader.load("/assets/textures/earth_specular_2048.jpg");
      const earthNorm = textureLoader.load("/assets/textures/earth_normal_2048.jpg");
      const cloudMap = textureLoader.load("/assets/textures/earth_clouds_1024.png");

      const earthGeo = new THREE.SphereGeometry(1, 64, 64);
      const earthMat = new THREE.MeshPhongMaterial({
        map: earthMap,
        specularMap: earthSpec,
        specular: new THREE.Color(0x666666),
        shininess: 15,
        normalMap: earthNorm,
        normalScale: new THREE.Vector2(0.8, 0.8),
      });
      const earth = new THREE.Mesh(earthGeo, earthMat);
      scene.add(earth);

      const cloudGeo = new THREE.SphereGeometry(1.012, 64, 64);
      const cloudMat = new THREE.MeshPhongMaterial({
        map: cloudMap,
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const clouds = new THREE.Mesh(cloudGeo, cloudMat);
      scene.add(clouds);

      const glowGeo = new THREE.SphereGeometry(1.06, 64, 64);
      const glowMat = new THREE.MeshPhongMaterial({
        color: 0x3b82f6,
        transparent: true,
        opacity: 0.18,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const glow = new THREE.Mesh(glowGeo, glowMat);
      scene.add(glow);

      // Stars
      const starsGeo = new THREE.BufferGeometry();
      const starCount = 1500;
      const positions = new Float32Array(starCount * 3);
      for (let i = 0; i < starCount * 3; i += 3) {
        const r = 40 + Math.random() * 80;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(Math.random() * 2 - 1);
        positions[i] = r * Math.sin(phi) * Math.cos(theta);
        positions[i + 1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i + 2] = r * Math.cos(phi);
      }
      starsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

      const starsMat = new THREE.PointsMaterial({
        color: 0xaaccff,
        size: 0.22,
        transparent: true,
        opacity: 0.75,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const stars = new THREE.Points(starsGeo, starsMat);
      scene.add(stars);

      const resize = () => {
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        if (w === 0 || h === 0) return;
        camera.position.z = w < 768 ? 4.35 : 3.75;
        if (canvas.width !== w || canvas.height !== h) {
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
        }
      };

      loadingManager.onLoad = () => {
        if (disposed) return;
        resize();
        // Warm up GPU texture upload & shaders before dismissing preloader
        renderer.render(scene, camera);
        requestAnimationFrame(() => {
          if (disposed) return;
          renderer.render(scene, camera);
          signalHeroReady();
        });
      };

      loadingManager.onError = () => {
        signalHeroReady();
      };

      // Mouse parallax & Scroll-velocity rotation
      let mouseX = 0;
      let mouseY = 0;
      let targetRotationX = 0;
      let lastScrollY = window.scrollY;
      let scrollBoost = 0;

      const onMouseMove = (e: MouseEvent) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
        targetRotationX = mouseY * 0.15;
      };

      const onScroll = () => {
        const currentY = window.scrollY;
        const deltaY = currentY - lastScrollY;
        lastScrollY = currentY;
        // Accumulate scroll velocity so slow scroll = slow boost, fast scroll = fast spin
        scrollBoost = Math.max(-45, Math.min(45, scrollBoost + deltaY * 0.35));
      };

      document.addEventListener("mousemove", onMouseMove, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", resize);

      let lastTime = performance.now();
      const animate = (now: number) => {
        rafId = requestAnimationFrame(animate);
        const dt = Math.min((now - lastTime) / 16.6667, 3); // normalized to 60fps
        lastTime = now;

        // Apply base rotation + scroll-speed-proportional parallax rotation
        earth.rotation.y += 0.0013 * dt + scrollBoost * 0.0022;
        clouds.rotation.y += 0.0016 * dt + scrollBoost * 0.0027;
        scrollBoost *= Math.pow(0.88, dt);

        const lerpRot = 1 - Math.pow(1 - 0.03, dt);
        const lerpCam = 1 - Math.pow(1 - 0.04, dt);

        earth.rotation.x += (targetRotationX - earth.rotation.x) * lerpRot;
        clouds.rotation.x = earth.rotation.x * 0.9;

        camera.position.x += (mouseX * 0.16 - camera.position.x) * lerpCam;
        camera.position.y += (-mouseY * 0.08 - camera.position.y) * lerpCam;
        camera.lookAt(0, 0, 0);

        stars.rotation.y += 0.00006 * dt + scrollBoost * 0.00018;
        stars.rotation.x += 0.00003 * dt;

        renderer.render(scene, camera);
      };

      resize();
      rafId = requestAnimationFrame(animate);

      return () => {
        disposed = true;
        cancelAnimationFrame(rafId);
        document.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", resize);
        earthGeo.dispose();
        earthMat.dispose();
        cloudGeo.dispose();
        cloudMat.dispose();
        glowGeo.dispose();
        glowMat.dispose();
        starsGeo.dispose();
        starsMat.dispose();
        earthMap.dispose();
        earthSpec.dispose();
        earthNorm.dispose();
        cloudMap.dispose();
        renderer.dispose();
      };
    } catch {
      signalHeroReady();
    }
  }, []);

  return <canvas ref={canvasRef} id="globe-canvas" />;
}
