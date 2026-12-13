/**
 * Cre8TechIN — Main Application Script
 * ============================================================================
 * Architecture:
 *  - Framework-free ES Module (Vanilla JS)
 *  - Three.js 0.184.0 (single persistent WebGLRenderer, 12 chapter groups)
 *  - GSAP 3.15.0 + ScrollTrigger + ScrollToPlugin (scroll orchestration)
 *  - Anime.js 4.5.0 (supplementary staggered effects & UI sequences)
 */

import * as THREE from './vendor/three/three.module.min.js';
import { gsap } from './vendor/gsap/index.js';
import ScrollTrigger from './vendor/gsap/ScrollTrigger.js';
import ScrollToPlugin from './vendor/gsap/ScrollToPlugin.js';
import { animate, stagger } from './vendor/anime/anime.esm.min.js';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

/* --------------------------------------------------------------------------
   Editable Brand & Content Configuration
   Replace placeholders here when official Cre8TechIN URLs/projects exist.
   -------------------------------------------------------------------------- */
export const CRE8TECHIN_CONFIG = {
  /**
   * Set to an official URL (e.g., 'https://example.com/apply') to navigate directly
   * when clicking "Explore Opportunities" in Chapter 12.
   * Leave empty ('') to display a clear, non-deceptive configuration dialog.
   */
  enrollmentUrl: '',
  enrollmentLabel: 'Explore Opportunities',

  artifacts: {
    'kinetic-wayfinder': {
      eyebrow: 'Chapter 05 • Illustrative Example Artifact',
      title: 'Kinetic Wayfinder',
      body: [
        'A fictional spatial interface study demonstrating how subtle 3D parallax, chapter progression cues, and disciplined dark contrast orient visitors across long-form digital narratives.',
        'All specifications shown here are illustrative concept placeholders designed to showcase interactive inspection without inventing real client deliverables.'
      ],
      meta: [
        ['Status', 'Illustrative Demo Placeholder'],
        ['Focus', 'Scroll-driven orientation & spatial depth'],
        ['Interface Layer', 'Semantic HTML + CSS 3D + Native Dialog']
      ]
    },
    'harmonic-lattice': {
      eyebrow: 'Chapter 05 • Illustrative Example Artifact',
      title: 'Harmonic Lattice',
      body: [
        'A conceptual prototype studying how procedural WebGL geometry and modular vector lines can convey interconnected thinking while keeping GPU draw calls minimal.',
        'Designed as an editable example slot ready to be replaced by real Cre8TechIN studio or cohort artifacts.'
      ],
      meta: [
        ['Status', 'Illustrative Demo Placeholder'],
        ['Focus', 'Procedural Three.js geometry & line networks'],
        ['Architecture', 'Zero-build static ES modules']
      ]
    },
    'chronicle-engine': {
      eyebrow: 'Chapter 05 • Illustrative Example Artifact',
      title: 'Chronicle Engine',
      body: [
        'An editorial storytelling concept pairing variable typography (Bricolage Grotesque & Manrope) with accessible focus-managed overlays and reduced-motion fallbacks.',
        'Demonstrates how expressive motion and strict accessibility coexist.'
      ],
      meta: [
        ['Status', 'Illustrative Demo Placeholder'],
        ['Focus', 'Editorial typography & inclusive motion'],
        ['Accessibility', 'Keyboard-first & reduced-motion aware']
      ]
    }
  },

  identities: {
    explorer: {
      eyebrow: 'Chapter 08 • Illustrative Creative Mindset',
      title: 'Explorer',
      body: [
        'The Explorer mindset begins with curiosity—asking why conventions exist and testing unfamiliar frontiers before rushing to conclusions.',
        'This theme is illustrative and conceptual, inviting visitors to see where their own natural curiosity fits within a creative community.'
      ],
      meta: [
        ['Orientation', 'Discovery & Open Inquiry'],
        ['Strength', 'Connecting unexpected ideas across domains']
      ]
    },
    builder: {
      eyebrow: 'Chapter 08 • Illustrative Creative Mindset',
      title: 'Builder',
      body: [
        'The Builder mindset turns loose hypotheses into structured, working reality—balancing performance, resilience, and clean architecture.',
        'Whether working with code, hardware, or systems, Builders give form to ambition.'
      ],
      meta: [
        ['Orientation', 'Engineering & Execution'],
        ['Strength', 'Translating concepts into reliable artifacts']
      ]
    },
    designer: {
      eyebrow: 'Chapter 08 • Illustrative Creative Mindset',
      title: 'Designer',
      body: [
        'The Designer mindset shapes clarity, visual tension, typography, and tactile interaction so technology feels human and memorable.',
        'Every proportion, pause, and surface is treated as part of the story.'
      ],
      meta: [
        ['Orientation', 'Visual Craft & Experience'],
        ['Strength', 'Composing hierarchy, rhythm, and emotion']
      ]
    },
    innovator: {
      eyebrow: 'Chapter 08 • Illustrative Creative Mindset',
      title: 'Innovator',
      body: [
        'The Innovator mindset challenges boundaries between disciplines—combining storytelling, systems thinking, and experimentation to imagine what comes next.',
        'It thrives where collaboration turns bold questions into tangible momentum.'
      ],
      meta: [
        ['Orientation', 'Synthesis & Invention'],
        ['Strength', 'Reframing problems into fresh opportunities']
      ]
    }
  },

  projects: {
    'orbital-narrative': {
      eyebrow: 'Chapter 09 • Sample Showcase Entry (Placeholder)',
      title: 'Orbital Narrative Study',
      body: [
        'This sample showcase slot demonstrates how Cre8TechIN projects can be presented with rich editorial framing, visual previews, and accessible inspection.',
        'Replace the image, description, and optional externalUrl in CRE8TECHIN_CONFIG.projects when verified project work is ready.'
      ],
      meta: [
        ['Category', 'Spatial Storytelling (Sample)'],
        ['Entry Type', 'Replaceable Placeholder'],
        ['External Link', 'Not configured']
      ],
      externalUrl: ''
    },
    'constellation-graph': {
      eyebrow: 'Chapter 09 • Sample Showcase Entry (Placeholder)',
      title: 'Constellation Graph Demo',
      body: [
        'A placeholder case entry illustrating network visualization and collaborative system mapping without fabricating real outcomes or statistics.',
        'Prepared for direct substitution with official Cre8TechIN initiatives.'
      ],
      meta: [
        ['Category', 'Network Visuals (Sample)'],
        ['Entry Type', 'Replaceable Placeholder'],
        ['External Link', 'Not configured']
      ],
      externalUrl: ''
    },
    'editorial-grid': {
      eyebrow: 'Chapter 09 • Sample Showcase Entry (Placeholder)',
      title: 'Editorial Grid Framework',
      body: [
        'A placeholder design-system entry showcasing dark editorial typography, restrained gold detailing, and responsive CSS 3D card depth.',
        'Ready to link to live documentation or case studies once provided.'
      ],
      meta: [
        ['Category', 'Design System (Sample)'],
        ['Entry Type', 'Replaceable Placeholder'],
        ['External Link', 'Not configured']
      ],
      externalUrl: ''
    }
  }
};

/* --------------------------------------------------------------------------
   Global Motion & Application State
   -------------------------------------------------------------------------- */
const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

const appState = {
  reducedMotion: motionQuery.matches,
  activeChapter: 1,
  scrollProgress: 0,
  chapterFloat: 0,
  ch03Progress: 0,
  ch04Progress: 0,
  ch07Progress: 0,
  pointerX: 0,
  pointerY: 0,
  sectionBounds: []
};

/* --------------------------------------------------------------------------
   Persistent Single-Renderer Three.js Engine
   -------------------------------------------------------------------------- */
class ThreeStoryEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.isInitialized = false;
    this.isPaused = false;
    this.rafId = null;
    this.clock = new THREE.Clock();
    this.elapsed = 0;

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.chapterGroups = [];
    this.disposables = { geometries: [], materials: [] };

    this.currentCamPos = new THREE.Vector3(0, 0, 8.2);
    this.currentLookAt = new THREE.Vector3(0, 0, 0);
    this.targetCamPos = new THREE.Vector3();
    this.targetLookAt = new THREE.Vector3();

    this.heroCore = null;
    this.heroRingA = null;
    this.heroRingB = null;
    this.heroHalo = null;
    this.ambientDust = null;
    this.sparkNodes = [];
    this.sparkLines = null;
    this.breakShards = [];
    this.assemblyParts = [];
    this.workshopPieces = [];
    this.networkClusters = [];
    this.networkBridges = null;
    this.impactPillars = [];
    this.finaleRig = null;

    this.cameraWaypoints = [
      { pos: [2.1, 0.2, 8.2], look: [0.9, 0.0, 0.0] },
      { pos: [-1.4, 0.6, 8.8], look: [-0.4, 0.2, 0.0] },
      { pos: [-1.6, 0.1, 8.4], look: [1.1, 0.0, 0.0] },
      { pos: [1.8, 0.3, 8.0], look: [-1.0, 0.0, 0.0] },
      { pos: [0.0, 1.1, 10.2], look: [0.0, 0.0, 0.0] },
      { pos: [0.3, -0.2, 8.6], look: [0.0, 0.1, 0.0] },
      { pos: [0.0, 0.5, 9.0], look: [0.0, 0.0, 0.0] },
      { pos: [0.0, 0.8, 10.6], look: [0.0, 0.0, 0.0] },
      { pos: [-0.8, 0.9, 10.4], look: [0.0, 0.0, 0.0] },
      { pos: [1.2, 0.4, 9.2], look: [0.0, 0.2, 0.0] },
      { pos: [-1.7, 0.2, 8.0], look: [0.8, 0.0, 0.0] },
      { pos: [0.0, 0.15, 8.8], look: [0.0, 0.0, 0.0] }
    ];
  }

  init() {
    if (!this.canvas) {
      return false;
    }

    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch {
      return false;
    }

    const isCompact = window.innerWidth < 768;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isCompact ? 1.5 : 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x101110, 0.032);

    this.camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.1,
      100
    );
    this.camera.position.copy(this.currentCamPos);

    this.#setupLights();
    this.#createSharedResources();
    this.#buildAllChapters();
    this.#buildAmbientDust(isCompact ? 140 : 320);

    this.isInitialized = true;
    this.updateSceneFromScroll();
    this.renderSingleFrame();
    this.startLoop();

    return true;
  }

  #trackGeo(geo) {
    this.disposables.geometries.push(geo);
    return geo;
  }

  #trackMat(mat) {
    this.disposables.materials.push(mat);
    return mat;
  }

  #setupLights() {
    const ambient = new THREE.AmbientLight(0xece9e1, 0.55);
    this.scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xd0b27a, 2.3);
    keyLight.position.set(5, 6, 6);
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xece9e1, 1.15);
    rimLight.position.set(-6, -3, -4);
    this.scene.add(rimLight);

    const warmPoint = new THREE.PointLight(0xc5ab76, 3.4, 24, 1.5);
    warmPoint.position.set(1.5, 1.2, 3.5);
    this.scene.add(warmPoint);
  }

  #createSharedResources() {
    this.matGold = this.#trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xc5ab76,
        metalness: 0.78,
        roughness: 0.24
      })
    );

    this.matGoldBright = this.#trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xd0b27a,
        metalness: 0.85,
        roughness: 0.18,
        emissive: 0x3b2f16,
        emissiveIntensity: 0.35
      })
    );

    this.matObsidian = this.#trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x1b1c1a,
        metalness: 0.55,
        roughness: 0.35
      })
    );

    this.matWireGold = this.#trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xc5ab76,
        transparent: true,
        opacity: 0.42,
        wireframe: true
      })
    );

    this.matWireIvory = this.#trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xece9e1,
        transparent: true,
        opacity: 0.2,
        wireframe: true
      })
    );

    this.matLineGold = this.#trackMat(
      new THREE.LineBasicMaterial({
        color: 0xc5ab76,
        transparent: true,
        opacity: 0.5
      })
    );

    this.matNodeIvory = this.#trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xece9e1,
        emissive: 0x5c5340,
        emissiveIntensity: 0.25,
        roughness: 0.3,
        metalness: 0.2
      })
    );
  }

  #buildAllChapters() {
    for (let i = 0; i < 12; i++) {
      const group = new THREE.Group();
      group.visible = i === 0;
      this.scene.add(group);
      this.chapterGroups.push(group);
    }

    this.#buildCh01Arrival(this.chapterGroups[0]);
    this.#buildCh02Spark(this.chapterGroups[1]);
    this.#buildCh03BreakOrdinary(this.chapterGroups[2]);
    this.#buildCh04CreativeProcess(this.chapterGroups[3]);
    this.#buildCh05ConceptFrame(this.chapterGroups[4]);
    this.#buildCh06Workshop(this.chapterGroups[5]);
    this.#buildCh07FindPeople(this.chapterGroups[6]);
    this.#buildCh08IdentityHalo(this.chapterGroups[7]);
    this.#buildCh09ShowcaseGrid(this.chapterGroups[8]);
    this.#buildCh10Impact(this.chapterGroups[9]);
    this.#buildCh11NextChapter(this.chapterGroups[10]);
    this.#buildCh12BeginCreating(this.chapterGroups[11]);
  }

  #buildCh01Arrival(group) {
    group.position.set(1.55, 0.1, 0);

    this.heroCore = new THREE.Mesh(
      this.#trackGeo(new THREE.IcosahedronGeometry(1.05, 0)),
      this.matObsidian
    );
    group.add(this.heroCore);

    const coreWire = new THREE.Mesh(
      this.#trackGeo(new THREE.IcosahedronGeometry(1.08, 0)),
      this.matWireGold
    );
    this.heroCore.add(coreWire);

    this.heroRingA = new THREE.Mesh(
      this.#trackGeo(new THREE.TorusGeometry(1.68, 0.032, 16, 84)),
      this.matGoldBright
    );
    this.heroRingA.rotation.set(0.7, 0.4, 0);
    group.add(this.heroRingA);

    this.heroRingB = new THREE.Mesh(
      this.#trackGeo(new THREE.TorusGeometry(2.12, 0.018, 12, 96)),
      this.matGold
    );
    this.heroRingB.rotation.set(-0.55, 0.8, 0.25);
    group.add(this.heroRingB);

    this.heroHalo = new THREE.Mesh(
      this.#trackGeo(new THREE.DodecahedronGeometry(2.55, 0)),
      this.matWireIvory
    );
    group.add(this.heroHalo);
  }

  #buildCh02Spark(group) {
    group.position.set(-0.6, 0.45, 0);
    const nodeGeo = this.#trackGeo(new THREE.SphereGeometry(0.085, 16, 16));
    const count = 16;
    const positions = [];

    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.65 + (i % 3) * 0.45;
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.cos(phi) * 0.78;
      const z = r * Math.sin(phi) * Math.sin(theta);
      const pos = new THREE.Vector3(x, y, z);
      positions.push(pos);

      const mesh = new THREE.Mesh(nodeGeo, i % 2 === 0 ? this.matGoldBright : this.matNodeIvory);
      mesh.position.copy(pos);
      mesh.userData.basePos = pos.clone();
      group.add(mesh);
      this.sparkNodes.push(mesh);
    }

    const linePositions = [];
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        if (positions[i].distanceTo(positions[j]) < 2.55) {
          linePositions.push(
            positions[i].x, positions[i].y, positions[i].z,
            positions[j].x, positions[j].y, positions[j].z
          );
        }
      }
    }

    const lineGeo = this.#trackGeo(new THREE.BufferGeometry());
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    this.sparkLines = new THREE.LineSegments(lineGeo, this.matLineGold);
    group.add(this.sparkLines);
  }

  #buildCh03BreakOrdinary(group) {
    group.position.set(1.45, 0, 0);
    const plateGeo = this.#trackGeo(new THREE.BoxGeometry(0.46, 0.46, 0.09));
    let idx = 0;

    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = 0; z <= 1; z++) {
          const mesh = new THREE.Mesh(plateGeo, idx % 3 === 0 ? this.matGoldBright : this.matObsidian);
          const gridPos = new THREE.Vector3(x * 0.56, y * 0.56, (z - 0.5) * 0.56);
          const angle = (idx / 18) * Math.PI * 2;
          const radius = 1.75 + (idx % 3) * 0.32;
          const spiralPos = new THREE.Vector3(
            Math.cos(angle) * radius,
            Math.sin(angle * 2) * 0.85,
            Math.sin(angle) * radius
          );

          mesh.position.copy(gridPos);
          mesh.userData = { gridPos, spiralPos, idx };
          group.add(mesh);
          this.breakShards.push(mesh);
          idx++;
        }
      }
    }
  }

  #buildCh04CreativeProcess(group) {
    group.position.set(-1.35, 0.05, 0);

    const core = new THREE.Mesh(
      this.#trackGeo(new THREE.OctahedronGeometry(0.75, 0)),
      this.matGoldBright
    );
    core.userData = {
      exploded: new THREE.Vector3(0, 0, -1.2),
      assembled: new THREE.Vector3(0, 0, 0)
    };

    const topCap = new THREE.Mesh(
      this.#trackGeo(new THREE.ConeGeometry(0.68, 0.72, 6)),
      this.matObsidian
    );
    topCap.userData = {
      exploded: new THREE.Vector3(0, 2.1, 0.5),
      assembled: new THREE.Vector3(0, 0.92, 0)
    };

    const baseCap = new THREE.Mesh(
      this.#trackGeo(new THREE.CylinderGeometry(0.68, 0.45, 0.65, 6)),
      this.matObsidian
    );
    baseCap.userData = {
      exploded: new THREE.Vector3(0, -2.0, 0.4),
      assembled: new THREE.Vector3(0, -0.88, 0)
    };

    const leftWing = new THREE.Mesh(
      this.#trackGeo(new THREE.TorusGeometry(1.22, 0.04, 12, 48, Math.PI)),
      this.matGold
    );
    leftWing.rotation.z = Math.PI / 2;
    leftWing.userData = {
      exploded: new THREE.Vector3(-1.8, 0.5, 0.2),
      assembled: new THREE.Vector3(-0.08, 0, 0)
    };

    const rightWing = new THREE.Mesh(
      this.#trackGeo(new THREE.TorusGeometry(1.22, 0.04, 12, 48, Math.PI)),
      this.matGold
    );
    rightWing.rotation.z = -Math.PI / 2;
    rightWing.userData = {
      exploded: new THREE.Vector3(1.8, -0.5, -0.2),
      assembled: new THREE.Vector3(0.08, 0, 0)
    };

    this.assemblyParts = [core, topCap, baseCap, leftWing, rightWing];
    this.assemblyParts.forEach((p) => {
      p.position.copy(p.userData.exploded);
      group.add(p);
    });
  }

  #buildCh05ConceptFrame(group) {
    const outerRing = new THREE.Mesh(
      this.#trackGeo(new THREE.TorusGeometry(3.4, 0.016, 12, 100)),
      this.matGold
    );
    outerRing.rotation.x = 1.15;
    group.add(outerRing);

    const innerRing = new THREE.Mesh(
      this.#trackGeo(new THREE.TorusGeometry(2.5, 0.012, 12, 84)),
      this.matWireIvory
    );
    innerRing.rotation.y = 0.65;
    group.add(innerRing);
  }

  #buildCh06Workshop(group) {
    const shapes = [
      { geo: new THREE.TorusKnotGeometry(0.62, 0.14, 72, 12), mat: this.matGold, pos: [-2.1, 0.65, -0.4] },
      { geo: new THREE.OctahedronGeometry(0.7, 0), mat: this.matWireGold, pos: [2.2, 0.5, 0.2] },
      { geo: new THREE.CylinderGeometry(0.55, 0.55, 0.9, 8), mat: this.matObsidian, pos: [0.1, 0.2, 0.6] },
      { geo: new THREE.TorusGeometry(1.05, 0.024, 12, 64), mat: this.matGoldBright, pos: [0.1, 0.2, 0.6] },
      { geo: new THREE.BoxGeometry(0.75, 0.75, 0.75), mat: this.matWireIvory, pos: [-1.4, -0.95, 0.4] }
    ];

    shapes.forEach((item, idx) => {
      const mesh = new THREE.Mesh(this.#trackGeo(item.geo), item.mat);
      mesh.position.set(...item.pos);
      mesh.userData = { baseY: item.pos[1], phase: idx * 1.1 };
      group.add(mesh);
      this.workshopPieces.push(mesh);
    });
  }

  #buildCh07FindPeople(group) {
    const nodeGeo = this.#trackGeo(new THREE.SphereGeometry(0.11, 16, 16));
    const clusterOrigins = [
      new THREE.Vector3(-2.6, 0.55, 0.2),
      new THREE.Vector3(2.6, 0.45, -0.3),
      new THREE.Vector3(0.0, -1.6, 0.3)
    ];
    const clusterTargets = [
      new THREE.Vector3(-0.95, 0.35, 0.1),
      new THREE.Vector3(0.95, 0.3, -0.15),
      new THREE.Vector3(0.0, -0.55, 0.2)
    ];

    clusterOrigins.forEach((origin, cIdx) => {
      const cluster = new THREE.Group();
      cluster.position.copy(origin);
      cluster.userData = { origin: origin.clone(), target: clusterTargets[cIdx] };

      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const m = new THREE.Mesh(nodeGeo, i === 0 ? this.matGoldBright : this.matNodeIvory);
        m.position.set(Math.cos(a) * 0.45, Math.sin(a) * 0.45, (i % 2 === 0 ? 1 : -1) * 0.18);
        cluster.add(m);
      }

      group.add(cluster);
      this.networkClusters.push(cluster);
    });

    const bridgeGeo = this.#trackGeo(new THREE.BufferGeometry());
    bridgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(18), 3));
    this.networkBridges = new THREE.LineSegments(bridgeGeo, this.matLineGold);
    group.add(this.networkBridges);
  }

  #buildCh08IdentityHalo(group) {
    for (let i = 0; i < 4; i++) {
      const ring = new THREE.Mesh(
        this.#trackGeo(new THREE.TorusGeometry(2.1 + i * 0.48, 0.014, 10, 72)),
        i % 2 === 0 ? this.matGold : this.matWireIvory
      );
      ring.rotation.set(0.45 + i * 0.12, i * 0.35, 0);
      group.add(ring);
    }
  }

  #buildCh09ShowcaseGrid(group) {
    const planeGeo = this.#trackGeo(new THREE.PlaneGeometry(7.5, 4.5, 12, 8));
    const grid = new THREE.Mesh(planeGeo, this.matWireIvory);
    grid.rotation.x = -0.78;
    grid.position.set(0, -1.35, -1.2);
    group.add(grid);

    const arc = new THREE.Mesh(
      this.#trackGeo(new THREE.TorusGeometry(2.8, 0.02, 12, 80, Math.PI)),
      this.matGold
    );
    arc.position.set(1.6, 0.5, -1.5);
    group.add(arc);
  }

  #buildCh10Impact(group) {
    const offsets = [-1.65, -0.55, 0.55, 1.65];
    offsets.forEach((x, idx) => {
      const pillar = new THREE.Mesh(
        this.#trackGeo(new THREE.CylinderGeometry(0.08, 0.08, 2.6 + (idx % 2) * 0.7, 16)),
        idx % 2 === 0 ? this.matGoldBright : this.matObsidian
      );
      pillar.position.set(x, -0.2, -0.4);
      group.add(pillar);

      const halo = new THREE.Mesh(
        this.#trackGeo(new THREE.TorusGeometry(0.38, 0.015, 10, 40)),
        this.matGold
      );
      halo.rotation.x = Math.PI / 2;
      halo.position.set(x, 0.9, -0.4);
      group.add(halo);
      this.impactPillars.push({ pillar, halo, idx });
    });
  }

  #buildCh11NextChapter(group) {
    group.position.set(1.35, 0.05, 0);

    const refinedCore = new THREE.Mesh(
      this.#trackGeo(new THREE.IcosahedronGeometry(1.12, 1)),
      this.matGoldBright
    );
    group.add(refinedCore);

    const cage = new THREE.Mesh(
      this.#trackGeo(new THREE.IcosahedronGeometry(1.42, 0)),
      this.matWireIvory
    );
    group.add(cage);

    const ring1 = new THREE.Mesh(
      this.#trackGeo(new THREE.TorusGeometry(2.05, 0.028, 16, 96)),
      this.matGold
    );
    ring1.rotation.set(0.65, 0.35, 0);
    group.add(ring1);

    const ring2 = new THREE.Mesh(
      this.#trackGeo(new THREE.TorusGeometry(2.45, 0.016, 12, 96)),
      this.matGoldBright
    );
    ring2.rotation.set(-0.55, 0.75, 0.2);
    group.add(ring2);
  }

  #buildCh12BeginCreating(group) {
    this.finaleRig = new THREE.Group();

    const jewel = new THREE.Mesh(
      this.#trackGeo(new THREE.OctahedronGeometry(0.95, 0)),
      this.matGoldBright
    );
    this.finaleRig.add(jewel);

    const ringA = new THREE.Mesh(
      this.#trackGeo(new THREE.TorusGeometry(1.85, 0.024, 14, 90)),
      this.matGold
    );
    ringA.rotation.x = 0.85;
    this.finaleRig.add(ringA);

    const ringB = new THREE.Mesh(
      this.#trackGeo(new THREE.TorusGeometry(2.35, 0.015, 12, 90)),
      this.matWireIvory
    );
    ringB.rotation.y = 0.9;
    this.finaleRig.add(ringB);

    group.add(this.finaleRig);
  }

  #buildAmbientDust(count) {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1.5;
    }

    const geo = this.#trackGeo(new THREE.BufferGeometry());
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const mat = this.#trackMat(
      new THREE.PointsMaterial({
        color: 0xc5ab76,
        size: 0.042,
        transparent: true,
        opacity: 0.52,
        sizeAttenuation: true
      })
    );

    this.ambientDust = new THREE.Points(geo, mat);
    this.scene.add(this.ambientDust);
  }

  updateSceneFromScroll() {
    if (!this.isInitialized) return;

    const chFloat = THREE.MathUtils.clamp(appState.chapterFloat, 0, 11);
    const idxLow = Math.floor(chFloat);
    const idxHigh = Math.min(11, idxLow + 1);
    const alpha = chFloat - idxLow;

    const wpA = this.cameraWaypoints[idxLow];
    const wpB = this.cameraWaypoints[idxHigh];

    const px = THREE.MathUtils.lerp(wpA.pos[0], wpB.pos[0], alpha);
    const py = THREE.MathUtils.lerp(wpA.pos[1], wpB.pos[1], alpha);
    const pz = THREE.MathUtils.lerp(wpA.pos[2], wpB.pos[2], alpha);

    const lx = THREE.MathUtils.lerp(wpA.look[0], wpB.look[0], alpha);
    const ly = THREE.MathUtils.lerp(wpA.look[1], wpB.look[1], alpha);
    const lz = THREE.MathUtils.lerp(wpA.look[2], wpB.look[2], alpha);

    const pointerOffset = appState.reducedMotion ? 0 : 0.28;
    this.targetCamPos.set(px + appState.pointerX * pointerOffset, py - appState.pointerY * pointerOffset, pz);
    this.targetLookAt.set(lx, ly, lz);

    for (let i = 0; i < 12; i++) {
      const dist = Math.abs(chFloat - i);
      const group = this.chapterGroups[i];
      if (dist < 1.15) {
        group.visible = true;
        const proximity = 1 - Math.min(1, dist / 1.15);
        const s = 0.72 + proximity * 0.28;
        group.scale.setScalar(s);
        group.position.z = dist * -1.4;
      } else {
        group.visible = false;
      }
    }

    const p3 = appState.reducedMotion ? 0.65 : appState.ch03Progress;
    this.breakShards.forEach((shard) => {
      shard.position.lerpVectors(shard.userData.gridPos, shard.userData.spiralPos, p3);
      shard.rotation.x = p3 * 0.8 + shard.userData.idx * 0.1;
      shard.rotation.y = p3 * 1.4;
    });

    const p4 = appState.reducedMotion ? 1.0 : THREE.MathUtils.smoothstep(appState.ch04Progress, 0.08, 0.88);
    this.assemblyParts.forEach((part) => {
      part.position.lerpVectors(part.userData.exploded, part.userData.assembled, p4);
      part.rotation.y = (1 - p4) * 1.2;
    });

    const p7 = appState.reducedMotion ? 1.0 : THREE.MathUtils.smoothstep(appState.ch07Progress, 0.1, 0.85);
    this.networkClusters.forEach((cluster) => {
      cluster.position.lerpVectors(cluster.userData.origin, cluster.userData.target, p7);
    });

    if (this.networkBridges && this.networkClusters.length === 3) {
      const attr = this.networkBridges.geometry.getAttribute('position');
      const c0 = this.networkClusters[0].position;
      const c1 = this.networkClusters[1].position;
      const c2 = this.networkClusters[2].position;
      attr.setXYZ(0, c0.x, c0.y, c0.z);
      attr.setXYZ(1, c1.x, c1.y, c1.z);
      attr.setXYZ(2, c1.x, c1.y, c1.z);
      attr.setXYZ(3, c2.x, c2.y, c2.z);
      attr.setXYZ(4, c2.x, c2.y, c2.z);
      attr.setXYZ(5, c0.x, c0.y, c0.z);
      attr.needsUpdate = true;
    }
  }

  renderSingleFrame() {
    if (!this.isInitialized) return;
    if (appState.reducedMotion) {
      this.currentCamPos.copy(this.targetCamPos);
      this.currentLookAt.copy(this.targetLookAt);
    }
    this.camera.position.copy(this.currentCamPos);
    this.camera.lookAt(this.currentLookAt);
    this.renderer.render(this.scene, this.camera);
  }

  #animateFrame = () => {
    if (this.isPaused || !this.isInitialized) return;

    const delta = Math.min(this.clock.getDelta(), 0.05);
    if (!appState.reducedMotion) {
      this.elapsed += delta;
    }
    const t = this.elapsed;

    const dampFactor = appState.reducedMotion ? 1 : Math.min(1, delta * 5.2);
    this.currentCamPos.lerp(this.targetCamPos, dampFactor);
    this.currentLookAt.lerp(this.targetLookAt, dampFactor);
    this.camera.position.copy(this.currentCamPos);
    this.camera.lookAt(this.currentLookAt);

    if (!appState.reducedMotion) {
      if (this.chapterGroups[0]?.visible) {
        this.heroCore.rotation.y = t * 0.28;
        this.heroCore.rotation.x = Math.sin(t * 0.4) * 0.14;
        this.heroRingA.rotation.z = t * 0.22;
        this.heroRingB.rotation.x = -0.55 + t * 0.16;
        this.heroHalo.rotation.y = -t * 0.1;
      }

      if (this.chapterGroups[1]?.visible) {
        this.chapterGroups[1].rotation.y = t * 0.18;
        this.sparkNodes.forEach((n, idx) => {
          n.position.y = n.userData.basePos.y + Math.sin(t * 1.4 + idx) * 0.07;
        });
      }

      if (this.chapterGroups[4]?.visible) {
        this.chapterGroups[4].rotation.y = t * 0.08;
      }

      if (this.chapterGroups[5]?.visible) {
        this.workshopPieces.forEach((piece) => {
          piece.rotation.x = t * 0.24 + piece.userData.phase;
          piece.rotation.y = t * 0.32;
          piece.position.y = piece.userData.baseY + Math.sin(t * 1.1 + piece.userData.phase) * 0.12;
        });
      }

      if (this.chapterGroups[6]?.visible) {
        this.networkClusters.forEach((c, idx) => {
          c.rotation.y = t * (0.25 + idx * 0.08);
        });
      }

      if (this.chapterGroups[7]?.visible) {
        this.chapterGroups[7].rotation.y = -t * 0.07;
      }

      if (this.chapterGroups[8]?.visible) {
        this.chapterGroups[8].rotation.z = Math.sin(t * 0.2) * 0.05;
      }

      if (this.chapterGroups[9]?.visible) {
        this.impactPillars.forEach(({ halo, idx }) => {
          halo.position.y = 0.65 + Math.sin(t * 1.2 + idx * 0.8) * 0.22;
        });
      }

      if (this.chapterGroups[10]?.visible) {
        this.chapterGroups[10].rotation.y = t * 0.22;
      }

      if (this.chapterGroups[11]?.visible && this.finaleRig) {
        this.finaleRig.rotation.y = t * 0.2;
        this.finaleRig.rotation.x = Math.sin(t * 0.45) * 0.08;
      }

      if (this.ambientDust) {
        this.ambientDust.rotation.y = t * 0.025;
      }
    }

    this.renderer.render(this.scene, this.camera);
    this.rafId = requestAnimationFrame(this.#animateFrame);
  };

  startLoop() {
    if (this.rafId !== null || this.isPaused) return;
    this.clock.getDelta();
    this.rafId = requestAnimationFrame(this.#animateFrame);
  }

  pause() {
    this.isPaused = true;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  resume() {
    if (!this.isInitialized) return;
    this.isPaused = false;
    this.startLoop();
  }

  resize() {
    if (!this.isInitialized) return;
    const w = window.innerWidth;
    const h = Math.max(1, window.innerHeight);
    const isCompact = w < 768;

    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isCompact ? 1.5 : 2));
    this.renderer.setSize(w, h, false);
    this.renderSingleFrame();
  }

  dispose() {
    this.pause();
    this.disposables.geometries.forEach((g) => g.dispose());
    this.disposables.materials.forEach((m) => m.dispose());
    if (this.renderer) {
      this.renderer.dispose();
    }
    this.isInitialized = false;
  }
}

/* --------------------------------------------------------------------------
   DOM References & UI Controllers
   -------------------------------------------------------------------------- */
const dom = {
  chapters: Array.from(document.querySelectorAll('.chapter')),
  headerIndex: document.getElementById('header-chapter-index'),
  headerStage: document.getElementById('header-chapter-stage'),
  railFill: document.getElementById('progress-rail-fill'),
  mobileFill: document.getElementById('mobile-progress-fill'),
  railDots: Array.from(document.querySelectorAll('.rail-dot')),
  chapterNavLinks: Array.from(document.querySelectorAll('.chapter-nav-link')),
  chapterNavDialog: document.getElementById('chapter-nav-dialog'),
  detailDialog: document.getElementById('detail-dialog'),
  detailEyebrow: document.getElementById('detail-dialog-eyebrow'),
  detailTitle: document.getElementById('detail-dialog-title'),
  detailBody: document.getElementById('detail-dialog-body'),
  detailFooter: document.getElementById('detail-dialog-footer'),
  processSteps: Array.from(document.querySelectorAll('.process-step')),
  footerYear: document.getElementById('footer-year')
};

if (dom.footerYear) {
  dom.footerYear.textContent = String(new Date().getFullYear());
}

/* --------------------------------------------------------------------------
   Cached Section Bounds & Active Chapter Sync
   -------------------------------------------------------------------------- */
function computeSectionBounds() {
  const scrollY = window.scrollY;
  appState.sectionBounds = dom.chapters.map((section, idx) => {
    const rect = section.getBoundingClientRect();
    return {
      index: idx + 1,
      id: section.id,
      title: section.dataset.title || '',
      stage: section.dataset.stage || '',
      top: rect.top + scrollY,
      bottom: rect.bottom + scrollY,
      height: Math.max(1, rect.height)
    };
  });
}

function updateActiveChapterUI(chapterNumber) {
  if (appState.activeChapter === chapterNumber && dom.headerIndex?.textContent.startsWith(String(chapterNumber).padStart(2, '0'))) {
    return;
  }
  appState.activeChapter = chapterNumber;
  const meta = appState.sectionBounds[chapterNumber - 1];
  const padded = String(chapterNumber).padStart(2, '0');

  if (dom.headerIndex) {
    dom.headerIndex.textContent = `${padded} / 12`;
  }
  if (dom.headerStage && meta) {
    dom.headerStage.textContent = meta.stage;
  }

  dom.railDots.forEach((dot) => {
    const num = Number(dot.dataset.chapterLink);
    dot.classList.toggle('is-active', num === chapterNumber);
  });

  dom.chapterNavLinks.forEach((link) => {
    const num = Number(link.dataset.navChapter);
    if (num === chapterNumber) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

function updateProcessStepsHighlight(progress) {
  const activeStep = Math.min(3, Math.floor(progress * 4));
  dom.processSteps.forEach((el, idx) => {
    el.classList.toggle('is-active', idx === activeStep);
  });
}

/* --------------------------------------------------------------------------
   Smooth Scroll Navigation Helper
   -------------------------------------------------------------------------- */
function scrollToTarget(targetSelectorOrY) {
  if (appState.reducedMotion) {
    if (typeof targetSelectorOrY === 'number') {
      window.scrollTo(0, targetSelectorOrY);
    } else {
      const targetEl = document.querySelector(targetSelectorOrY);
      targetEl?.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
    return;
  }

  gsap.to(window, {
    duration: 0.95,
    scrollTo: { y: targetSelectorOrY, autoKill: true },
    ease: 'power3.inOut'
  });
}

/* --------------------------------------------------------------------------
   Native Dialogs with Focus Management
   -------------------------------------------------------------------------- */
let lastTriggerElement = null;

function openDialog(dialog, triggerEl) {
  if (!dialog) return;
  lastTriggerElement = triggerEl || document.activeElement;
  if (!dialog.open) {
    dialog.showModal();
  }
  const closeBtn = dialog.querySelector('[data-close-dialog]');
  closeBtn?.focus();
}

function closeDialog(dialog) {
  if (!dialog || !dialog.open) return;
  dialog.close();
  if (lastTriggerElement && typeof lastTriggerElement.focus === 'function') {
    lastTriggerElement.focus();
  }
  lastTriggerElement = null;
}

function wireDialogAccessibility(dialog) {
  if (!dialog) return;

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      closeDialog(dialog);
    }
  });

  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeDialog(dialog);
  });

  const closeButtons = dialog.querySelectorAll('[data-close-dialog]');
  closeButtons.forEach((btn) => {
    btn.addEventListener('click', () => closeDialog(dialog));
  });
}

wireDialogAccessibility(dom.chapterNavDialog);
wireDialogAccessibility(dom.detailDialog);

function renderDetailModal({ eyebrow, title, body, meta = [], externalUrl = '' }, triggerEl) {
  if (!dom.detailDialog) return;

  dom.detailEyebrow.textContent = eyebrow;
  dom.detailTitle.textContent = title;
  dom.detailBody.innerHTML = '';

  body.forEach((paragraph) => {
    const p = document.createElement('p');
    p.textContent = paragraph;
    dom.detailBody.appendChild(p);
  });

  if (meta.length > 0) {
    const ul = document.createElement('ul');
    ul.className = 'detail-meta-list';
    meta.forEach(([label, val]) => {
      const li = document.createElement('li');
      const strong = document.createElement('strong');
      strong.textContent = label;
      const span = document.createElement('span');
      span.textContent = val;
      li.append(strong, span);
      ul.appendChild(li);
    });
    dom.detailBody.appendChild(ul);
  }

  dom.detailFooter.innerHTML = '';

  if (externalUrl) {
    const link = document.createElement('a');
    link.href = externalUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = 'btn-primary';
    link.textContent = 'Open Project Link';
    dom.detailFooter.appendChild(link);
  }

  const dismissBtn = document.createElement('button');
  dismissBtn.type = 'button';
  dismissBtn.className = 'btn-secondary';
  dismissBtn.textContent = 'Close';
  dismissBtn.addEventListener('click', () => closeDialog(dom.detailDialog));
  dom.detailFooter.appendChild(dismissBtn);

  openDialog(dom.detailDialog, triggerEl);

  if (!appState.reducedMotion) {
    animate(dom.detailBody.children, {
      opacity: [0, 1],
      translateY: [10, 0],
      delay: stagger(55),
      duration: 380,
      ease: 'outQuad'
    });
  }
}

/* --------------------------------------------------------------------------
   Navigation & Interactive Triggers
   -------------------------------------------------------------------------- */
function setupInteractions() {
  const openChaptersBtn = document.getElementById('open-chapters-btn');
  const heroIndexBtn = document.getElementById('hero-index-btn');
  const closingChaptersBtn = document.getElementById('closing-chapters-btn');
  const backToTopBtn = document.getElementById('back-to-top-btn');
  const primaryEnrollmentBtn = document.getElementById('primary-enrollment-btn');

  [openChaptersBtn, heroIndexBtn, closingChaptersBtn].forEach((btn) => {
    btn?.addEventListener('click', () => {
      openDialog(dom.chapterNavDialog, btn);
      if (!appState.reducedMotion) {
        animate(dom.chapterNavLinks, {
          opacity: [0, 1],
          translateX: [-10, 0],
          delay: stagger(28),
          duration: 340,
          ease: 'outCubic'
        });
      }
    });
  });

  dom.chapterNavDialog?.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    const focusedIdx = dom.chapterNavLinks.indexOf(document.activeElement);
    if (focusedIdx === -1) return;
    event.preventDefault();
    const nextIdx =
      event.key === 'ArrowDown'
        ? (focusedIdx + 1) % dom.chapterNavLinks.length
        : (focusedIdx - 1 + dom.chapterNavLinks.length) % dom.chapterNavLinks.length;
    dom.chapterNavLinks[nextIdx].focus();
  });

  document.querySelectorAll('a[href^="#chapter-"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId) return;
      event.preventDefault();
      if (dom.chapterNavDialog?.open) {
        dom.chapterNavDialog.close();
      }
      scrollToTarget(targetId);
    });
  });

  backToTopBtn?.addEventListener('click', () => {
    scrollToTarget(0);
  });

  primaryEnrollmentBtn?.addEventListener('click', () => {
    const url = (CRE8TECHIN_CONFIG.enrollmentUrl || '').trim();
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }

    renderDetailModal(
      {
        eyebrow: 'Chapter 12 • Configurable Enrollment Destination',
        title: 'Opportunities Destination Placeholder',
        body: [
          'No external enrollment URL was provided in the supplied Cre8TechIN project report, so this website intentionally avoids inventing or linking to a fabricated destination.',
          'To connect this button to an official registration or cohort portal, set CRE8TECHIN_CONFIG.enrollmentUrl inside dist/app.js.'
        ],
        meta: [
          ['Brand', 'Cre8TechIN'],
          ['Config Key', 'CRE8TECHIN_CONFIG.enrollmentUrl'],
          ['Current State', 'Placeholder (Ready for Official URL)']
        ]
      },
      primaryEnrollmentBtn
    );
  });

  document.querySelectorAll('[data-dialog-type]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const type = btn.dataset.dialogType;
      const id = btn.dataset.dialogId;
      let entry = null;

      if (type === 'artifact') entry = CRE8TECHIN_CONFIG.artifacts[id];
      if (type === 'identity') entry = CRE8TECHIN_CONFIG.identities[id];
      if (type === 'project') entry = CRE8TECHIN_CONFIG.projects[id];

      if (entry) {
        renderDetailModal(entry, btn);
      }
    });
  });

  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (finePointer) {
    document.querySelectorAll('.css3d-card').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        if (appState.reducedMotion) return;
        const rect = card.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
        const ny = (event.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
        card.style.setProperty('--rx', `${(-ny * 7).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${(nx * 7).toFixed(2)}deg`);
      });

      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }
}

/* --------------------------------------------------------------------------
   GSAP ScrollTrigger & Anime.js Orchestration
   -------------------------------------------------------------------------- */
function setupScrollAndMotion(engine) {
  computeSectionBounds();
  updateActiveChapterUI(1);

  if (!appState.reducedMotion) {
    gsap.from('.hero-reveal', {
      y: 26,
      opacity: 0,
      duration: 0.9,
      stagger: 0.11,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });
  }

  ScrollTrigger.create({
    trigger: '#main-content',
    start: 'top top',
    end: 'bottom bottom',
    scrub: true,
    onUpdate: (self) => {
      appState.scrollProgress = self.progress;
      const pct = `${(self.progress * 100).toFixed(2)}%`;

      if (dom.railFill) dom.railFill.style.height = pct;
      if (dom.mobileFill) dom.mobileFill.style.width = pct;

      const anchorY = window.scrollY + window.innerHeight * 0.42;
      const bounds = appState.sectionBounds;
      let chFloat = 0;
      let activeNum = 1;

      for (let i = 0; i < bounds.length; i++) {
        const b = bounds[i];
        if (anchorY >= b.top && anchorY <= b.bottom) {
          const local = (anchorY - b.top) / b.height;
          chFloat = Math.min(11, i + local);
          activeNum = b.index;
          break;
        } else if (anchorY > b.bottom) {
          chFloat = Math.min(11, i + 1);
          activeNum = b.index;
        }
      }

      appState.chapterFloat = chFloat;
      updateActiveChapterUI(activeNum);
      engine.updateSceneFromScroll();
    }
  });

  const keywordPills = document.querySelectorAll('.keyword-pill');
  if (keywordPills.length > 0 && !appState.reducedMotion) {
    gsap.set(keywordPills, { opacity: 0, y: 16 });
    ScrollTrigger.create({
      trigger: '#chapter-02',
      start: 'top 72%',
      once: true,
      onEnter: () => {
        animate(keywordPills, {
          opacity: [0, 1],
          translateY: [16, 0],
          scale: [0.95, 1],
          delay: stagger(95, { start: 80 }),
          duration: 640,
          ease: 'outExpo'
        });
      }
    });
  }

  ScrollTrigger.create({
    trigger: '#chapter-03',
    start: 'top 80%',
    end: 'bottom 25%',
    scrub: true,
    onUpdate: (self) => {
      appState.ch03Progress = self.progress;
      engine.updateSceneFromScroll();
    }
  });

  ScrollTrigger.create({
    trigger: '#chapter-04',
    start: 'top 75%',
    end: 'bottom 35%',
    scrub: true,
    onUpdate: (self) => {
      appState.ch04Progress = self.progress;
      updateProcessStepsHighlight(self.progress);
      engine.updateSceneFromScroll();
    }
  });

  ScrollTrigger.create({
    trigger: '#chapter-07',
    start: 'top 82%',
    end: 'bottom 30%',
    scrub: true,
    onUpdate: (self) => {
      appState.ch07Progress = self.progress;
      engine.updateSceneFromScroll();
    }
  });

  if (!appState.reducedMotion) {
    dom.chapters.forEach((chapter) => {
      const items = chapter.querySelectorAll('.reveal-up');
      if (items.length === 0) return;

      gsap.fromTo(
        items,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: chapter,
            start: 'top 88%',
            end: 'bottom 2%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });
  }

  ScrollTrigger.addEventListener('refresh', () => {
    computeSectionBounds();
    engine.updateSceneFromScroll();
  });
}

/* --------------------------------------------------------------------------
   Bootstrap & Lifecycle Listeners
   -------------------------------------------------------------------------- */
function initApp() {
  const canvas = document.getElementById('webgl-canvas');
  const engine = new ThreeStoryEngine(canvas);
  const webglReady = engine.init();

  if (!webglReady) {
    document.documentElement.classList.add('no-webgl');
  }

  setupInteractions();
  setupScrollAndMotion(engine);

  window.addEventListener(
    'pointermove',
    (event) => {
      if (appState.reducedMotion) return;
      appState.pointerX = (event.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      appState.pointerY = (event.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
    },
    { passive: true }
  );

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      computeSectionBounds();
      engine.resize();
      ScrollTrigger.refresh();
    }, 150);
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      engine.pause();
    } else {
      engine.resume();
    }
  });

  motionQuery.addEventListener('change', (event) => {
    appState.reducedMotion = event.matches;
    engine.updateSceneFromScroll();
    engine.renderSingleFrame();
  });

  window.addEventListener('pagehide', () => {
    engine.dispose();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}