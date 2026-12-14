import * as THREE from 'three';
import { BuildingCollider, StaircaseZone, WalkableFloorZone } from './types';

export interface InteriorContext {
  worldGroup: THREE.Group;
  buildings: BuildingCollider[];
  staircases: StaircaseZone[];
  walkableFloors: WalkableFloorZone[];
}

export class InteriorKit {
  private readonly darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x3b2314, roughness: 0.68, metalness: 0.06 });
  private readonly warmOakMat = new THREE.MeshStandardMaterial({ color: 0x8b5a2b, roughness: 0.62, metalness: 0.05 });
  private readonly walnutMat = new THREE.MeshStandardMaterial({ color: 0x4a2c18, roughness: 0.58, metalness: 0.08 });
  private readonly brassMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.24, metalness: 0.88 });
  private readonly chromeMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.2, metalness: 0.9 });
  private readonly matteMetalMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.48, metalness: 0.62 });
  private readonly marbleMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.22, metalness: 0.08 });
  private readonly terracottaMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.82, metalness: 0.04 });
  private readonly leafMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.64, side: THREE.DoubleSide });
  private readonly leafBrightMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.58, side: THREE.DoubleSide });
  private readonly lampShadeMat = new THREE.MeshStandardMaterial({
    color: 0xfef3c7,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.72,
    roughness: 0.85,
  });
  private readonly glassPanelMat = new THREE.MeshPhysicalMaterial({
    color: 0x93c5fd,
    roughness: 0.08,
    metalness: 0.1,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.42,
  });

  /**
   * Multi-part composite Sofa (wooden frame, legs, 3 seat cushions, 3 backrests, 2 armrests, 2 accent pillows)
   */
  public createSofa(fabricColor = 0x334155, pillowColor = 0xf43f5e): THREE.Group {
    const g = new THREE.Group();
    const fabricMat = new THREE.MeshStandardMaterial({ color: fabricColor, roughness: 0.88, metalness: 0.02 });
    const pillowMat = new THREE.MeshStandardMaterial({ color: pillowColor, roughness: 0.86, metalness: 0.02 });

    // 4 tapered legs
    const legGeo = new THREE.CylinderGeometry(0.035, 0.025, 0.14, 8);
    for (const [lx, lz] of [[-1.08, -0.36], [1.08, -0.36], [-1.08, 0.36], [1.08, 0.36]]) {
      const leg = new THREE.Mesh(legGeo, this.darkWoodMat);
      leg.position.set(lx, 0.07, lz);
      g.add(leg);
    }

    // Upholstered base deck
    const base = new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.2, 0.9), this.walnutMat);
    base.position.set(0, 0.22, 0);
    base.castShadow = true;
    base.receiveShadow = true;
    g.add(base);

    // 3 plush seat cushions
    const seatGeo = new THREE.BoxGeometry(0.68, 0.15, 0.74);
    for (let i = -1; i <= 1; i++) {
      const seat = new THREE.Mesh(seatGeo, fabricMat);
      seat.position.set(i * 0.7, 0.38, 0.04);
      seat.castShadow = true;
      g.add(seat);
    }

    // Back frame + 3 backrest cushions
    const backFrame = new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.62, 0.16), fabricMat);
    backFrame.position.set(0, 0.62, -0.38);
    backFrame.castShadow = true;
    g.add(backFrame);

    const backGeo = new THREE.BoxGeometry(0.67, 0.42, 0.14);
    for (let i = -1; i <= 1; i++) {
      const bk = new THREE.Mesh(backGeo, fabricMat);
      bk.position.set(i * 0.7, 0.66, -0.25);
      bk.rotation.x = -0.1;
      g.add(bk);
    }

    // Twin padded armrests
    for (const sx of [-1.08, 1.08]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.42, 0.88), fabricMat);
      arm.position.set(sx, 0.51, 0);
      arm.castShadow = true;
      g.add(arm);
    }

    // Accent throw pillows
    const pilGeo = new THREE.BoxGeometry(0.28, 0.28, 0.1);
    for (const [px, rotZ] of [[-0.84, 0.18], [0.84, -0.18]]) {
      const pil = new THREE.Mesh(pilGeo, pillowMat);
      pil.position.set(px, 0.58, -0.1);
      pil.rotation.set(-0.22, px > 0 ? -0.35 : 0.35, rotZ);
      g.add(pil);
    }

    return g;
  }

  public createArmchair(fabricColor = 0x0f766e): THREE.Group {
    const g = new THREE.Group();
    const fabricMat = new THREE.MeshStandardMaterial({ color: fabricColor, roughness: 0.88 });
    const legGeo = new THREE.CylinderGeometry(0.03, 0.02, 0.14, 8);
    for (const [lx, lz] of [[-0.36, -0.34], [0.36, -0.34], [-0.36, 0.34], [0.36, 0.34]]) {
      const leg = new THREE.Mesh(legGeo, this.darkWoodMat);
      leg.position.set(lx, 0.07, lz);
      g.add(leg);
    }
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.2, 0.82), this.walnutMat);
    base.position.set(0, 0.22, 0);
    const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.16, 0.68), fabricMat);
    cushion.position.set(0, 0.38, 0.04);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.58, 0.16), fabricMat);
    back.position.set(0, 0.6, -0.33);
    back.castShadow = true;
    g.add(base, cushion, back);
    for (const sx of [-0.36, 0.36]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.38, 0.8), fabricMat);
      arm.position.set(sx, 0.49, 0);
      g.add(arm);
    }
    return g;
  }

  public createAreaRug(width: number, depth: number, mainColor = 0xcbd5e1, borderColor = 0xe11d48): THREE.Group {
    const g = new THREE.Group();
    const border = new THREE.Mesh(
      new THREE.BoxGeometry(width, 0.025, depth),
      new THREE.MeshStandardMaterial({ color: borderColor, roughness: 0.94 })
    );
    border.position.y = 0.012;
    border.receiveShadow = true;
    const inner = new THREE.Mesh(
      new THREE.BoxGeometry(width - 0.32, 0.03, depth - 0.32),
      new THREE.MeshStandardMaterial({ color: mainColor, roughness: 0.96 })
    );
    inner.position.y = 0.016;
    inner.receiveShadow = true;
    g.add(border, inner);
    return g;
  }

  public createCoffeeTable(): THREE.Group {
    const g = new THREE.Group();
    const legGeo = new THREE.CylinderGeometry(0.03, 0.025, 0.38, 8);
    for (const [lx, lz] of [[-0.58, -0.32], [0.58, -0.32], [-0.58, 0.32], [0.58, 0.32]]) {
      const leg = new THREE.Mesh(legGeo, this.matteMetalMat);
      leg.position.set(lx, 0.19, lz);
      g.add(leg);
    }
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.04, 0.62), this.darkWoodMat);
    shelf.position.y = 0.16;
    const top = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.06, 0.78), this.warmOakMat);
    top.position.y = 0.41;
    top.castShadow = true;
    top.receiveShadow = true;

    // Book & ceramic bowl centerpiece
    const book = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.045, 0.2),
      new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.5 })
    );
    book.position.set(-0.24, 0.46, 0.05);
    book.rotation.y = 0.22;
    const bowl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.08, 0.08, 12),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25 })
    );
    bowl.position.set(0.26, 0.48, -0.04);
    g.add(shelf, top, book, bowl);
    return g;
  }

  public createMediaConsoleAndTV(): THREE.Group {
    const g = new THREE.Group();
    // Low walnut credenza with 3 cabinet bays
    const cabinet = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.56, 0.52), this.walnutMat);
    cabinet.position.y = 0.34;
    cabinet.castShadow = true;
    cabinet.receiveShadow = true;
    g.add(cabinet);

    const doorMat = new THREE.MeshStandardMaterial({ color: 0x29180d, roughness: 0.5 });
    for (const dx of [-0.74, 0, 0.74]) {
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.42, 0.04), doorMat);
      door.position.set(dx, 0.34, 0.26);
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 6), this.brassMat);
      knob.position.set(dx + 0.22, 0.34, 0.29);
      g.add(door, knob);
    }

    // Stand + Wide Flat-Screen Smart TV with vibrant coastal sunset screen glow
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.14, 0.22), this.matteMetalMat);
    stand.position.set(0, 0.69, 0);
    const bezel = new THREE.Mesh(new THREE.BoxGeometry(2.05, 1.18, 0.07), this.matteMetalMat);
    bezel.position.set(0, 1.35, 0);
    bezel.castShadow = true;
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.94, 1.08),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.85,
        roughness: 0.15,
      })
    );
    screen.position.set(0, 1.35, 0.038);
    const soundbar = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.09, 0.12), this.matteMetalMat);
    soundbar.position.set(0, 0.67, 0.16);
    g.add(stand, bezel, screen, soundbar);
    return g;
  }

  public createDiningSet(chairColor = 0xe2e8f0): THREE.Group {
    const g = new THREE.Group();
    const chairMat = new THREE.MeshStandardMaterial({ color: chairColor, roughness: 0.72 });

    // Table top + trestle legs
    const top = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.08, 1.2), this.warmOakMat);
    top.position.y = 0.78;
    top.castShadow = true;
    top.receiveShadow = true;
    g.add(top);

    const legGeo = new THREE.BoxGeometry(0.1, 0.74, 0.9);
    for (const lx of [-0.76, 0.76]) {
      const leg = new THREE.Mesh(legGeo, this.darkWoodMat);
      leg.position.set(lx, 0.37, 0);
      leg.castShadow = true;
      g.add(leg);
    }

    // Centerpiece vase + candles
    const runner = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 0.015, 0.34),
      new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.9 })
    );
    runner.position.y = 0.825;
    const vase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.11, 0.24, 10),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3 })
    );
    vase.position.y = 0.94;
    g.add(runner, vase);

    // 4 dining chairs
    const chairOffsets: [number, number, number][] = [
      [-0.52, -0.78, 0],
      [0.52, -0.78, 0],
      [-0.52, 0.78, Math.PI],
      [0.52, 0.78, Math.PI],
    ];
    for (const [cx, cz, rotY] of chairOffsets) {
      const ch = new THREE.Group();
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.07, 0.46), chairMat);
      seat.position.y = 0.46;
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.48, 0.06), chairMat);
      back.position.set(0, 0.73, -0.2);
      for (const [lx, lz] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.018, 0.44, 6), this.darkWoodMat);
        leg.position.set(lx, 0.22, lz);
        ch.add(leg);
      }
      ch.add(seat, back);
      ch.position.set(cx, 0, cz);
      ch.rotation.y = rotY;
      g.add(ch);
    }

    return g;
  }

  public createKitchenCounter(opts?: { length?: number; hasEspresso?: boolean; accentColor?: number }): THREE.Group {
    const len = opts?.length ?? 3.6;
    const g = new THREE.Group();
    const cabMat = new THREE.MeshStandardMaterial({
      color: opts?.accentColor ?? 0x1e293b,
      roughness: 0.58,
      metalness: 0.12,
    });

    const base = new THREE.Mesh(new THREE.BoxGeometry(len, 0.9, 0.88), cabMat);
    base.position.y = 0.45;
    base.castShadow = true;
    base.receiveShadow = true;

    const top = new THREE.Mesh(new THREE.BoxGeometry(len + 0.12, 0.08, 1.04), this.marbleMat);
    top.position.y = 0.94;
    top.castShadow = true;
    top.receiveShadow = true;
    g.add(base, top);

    // Sink & chrome faucet
    const sink = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.04, 0.46), this.chromeMat);
    sink.position.set(-len * 0.25, 0.98, 0);
    const faucetStem = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.28, 8), this.chromeMat);
    faucetStem.position.set(-len * 0.25, 1.12, -0.2);
    const faucetSpout = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.16), this.chromeMat);
    faucetSpout.position.set(-len * 0.25, 1.25, -0.12);
    g.add(sink, faucetStem, faucetSpout);

    // Espresso machine or POS terminal on counter
    if (opts?.hasEspresso !== false) {
      const espBody = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.42, 0.4), this.chromeMat);
      espBody.position.set(len * 0.22, 1.19, -0.05);
      const espAccent = new THREE.Mesh(
        new THREE.BoxGeometry(0.58, 0.08, 0.42),
        new THREE.MeshStandardMaterial({ color: 0xe11d48, roughness: 0.28, metalness: 0.3 })
      );
      espAccent.position.set(len * 0.22, 1.38, -0.05);
      const cupMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25 });
      for (const cx of [len * 0.12, len * 0.28]) {
        const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.035, 0.09, 8), cupMat);
        cup.position.set(cx, 1.03, 0.24);
        g.add(cup);
      }
      g.add(espBody, espAccent);
    }

    // 2 barstools on customer side (+Z)
    const stoolTopMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.55 });
    for (const sx of [-len * 0.26, len * 0.26]) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.68, 8), this.chromeMat);
      pole.position.set(sx, 0.34, 0.78);
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.04, 12), this.chromeMat);
      foot.position.set(sx, 0.02, 0.78);
      const cushion = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.19, 0.1, 12), stoolTopMat);
      cushion.position.set(sx, 0.7, 0.78);
      g.add(pole, foot, cushion);
    }

    return g;
  }

  public createBedAndNightstand(spreadColor = 0x0284c7): THREE.Group {
    const g = new THREE.Group();
    const sheetMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.85 });
    const spreadMat = new THREE.MeshStandardMaterial({ color: spreadColor, roughness: 0.88 });

    // Bed frame + tall headboard
    const frame = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.26, 2.3), this.walnutMat);
    frame.position.set(0, 0.22, 0);
    frame.castShadow = true;
    const headboard = new THREE.Mesh(new THREE.BoxGeometry(2.16, 1.12, 0.14), this.walnutMat);
    headboard.position.set(0, 0.68, -1.1);
    headboard.castShadow = true;

    // Mattress + folded duvet
    const mattress = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.24, 2.14), sheetMat);
    mattress.position.set(0, 0.45, 0.02);
    const duvet = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.18, 1.48), spreadMat);
    duvet.position.set(0, 0.5, 0.36);

    // Pillows
    const pGeo = new THREE.BoxGeometry(0.72, 0.14, 0.42);
    for (const px of [-0.46, 0.46]) {
      const pil = new THREE.Mesh(pGeo, sheetMat);
      pil.position.set(px, 0.62, -0.78);
      pil.rotation.x = 0.18;
      g.add(pil);
    }

    // Flanking nightstand + glowing table lamp
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.55, 0.5), this.warmOakMat);
    stand.position.set(1.42, 0.28, -0.86);
    stand.castShadow = true;
    const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.16, 10), this.brassMat);
    lampBase.position.set(1.42, 0.63, -0.86);
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.19, 0.22, 12), this.lampShadeMat);
    shade.position.set(1.42, 0.81, -0.86);

    g.add(frame, headboard, mattress, duvet, stand, lampBase, shade);
    return g;
  }

  public createBookshelf(): THREE.Group {
    const g = new THREE.Group();
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.05, 0.06), this.darkWoodMat);
    back.position.set(0, 1.03, -0.17);
    g.add(back);
    for (const sx of [-0.67, 0.67]) {
      const side = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.05, 0.38), this.warmOakMat);
      side.position.set(sx, 1.03, 0);
      side.castShadow = true;
      g.add(side);
    }
    const bookColors = [0xe11d48, 0x0284c7, 0xf59e0b, 0x10b981, 0x8b5cf6];
    for (let s = 0; s < 4; s++) {
      const sy = 0.15 + s * 0.58;
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.05, 0.36), this.warmOakMat);
      shelf.position.set(0, sy, 0);
      g.add(shelf);
      if (s < 3) {
        for (let b = 0; b < 5; b++) {
          const bk = new THREE.Mesh(
            new THREE.BoxGeometry(0.11, 0.26 + (b % 2) * 0.06, 0.24),
            new THREE.MeshStandardMaterial({ color: bookColors[(s * 3 + b) % bookColors.length], roughness: 0.7 })
          );
          bk.position.set(-0.44 + b * 0.17, sy + 0.16, 0.02);
          g.add(bk);
        }
      }
    }
    return g;
  }

  public createPottedPlant(): THREE.Group {
    const g = new THREE.Group();
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.17, 0.42, 12), this.terracottaMat);
    pot.position.y = 0.21;
    pot.castShadow = true;
    const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.04, 10), this.darkWoodMat);
    soil.position.y = 0.41;
    g.add(pot, soil);

    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const stem = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.62 + (i % 2) * 0.16, 0.04),
        i % 2 === 0 ? this.leafMat : this.leafBrightMat
      );
      stem.position.set(Math.cos(a) * 0.14, 0.66, Math.sin(a) * 0.14);
      stem.rotation.set(Math.sin(a) * 0.42, a, -Math.cos(a) * 0.42);
      stem.castShadow = true;
      g.add(stem);
    }
    return g;
  }

  public createFloorLamp(): THREE.Group {
    const g = new THREE.Group();
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.05, 14), this.brassMat);
    base.position.y = 0.025;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 1.65, 10), this.brassMat);
    pole.position.y = 0.85;
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 0.34, 14), this.lampShadeMat);
    shade.position.y = 1.72;
    g.add(base, pole, shade);
    return g;
  }

  public createWallArt(accentColor = 0xf43f5e): THREE.Group {
    const g = new THREE.Group();
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.05, 0.06), this.darkWoodMat);
    const canvas = new THREE.Mesh(
      new THREE.BoxGeometry(1.34, 0.88, 0.07),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.9 })
    );
    const shapeA = new THREE.Mesh(
      new THREE.CircleGeometry(0.24, 16),
      new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.7 })
    );
    shapeA.position.set(-0.22, 0.06, 0.04);
    const shapeB = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.32, 0.01),
      new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.7 })
    );
    shapeB.position.set(0.24, -0.08, 0.04);
    g.add(frame, canvas, shapeA, shapeB);
    return g;
  }

  public createRetailShelf(accentColor = 0x10b981): THREE.Group {
    const g = new THREE.Group();
    const rack = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.85, 0.1), this.matteMetalMat);
    rack.position.y = 0.92;
    rack.castShadow = true;
    g.add(rack);

    const itemColors = [accentColor, 0x38bdf8, 0xf59e0b, 0xf43f5e, 0xe2e8f0];
    for (let row = 0; row < 3; row++) {
      const sy = 0.34 + row * 0.56;
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(2.54, 0.05, 0.62), this.chromeMat);
      shelf.position.set(0, sy, 0);
      g.add(shelf);
      for (let col = -3; col <= 3; col++) {
        const c = itemColors[Math.abs(row * 5 + col) % itemColors.length];
        const pkg = new THREE.Mesh(
          row === 1
            ? new THREE.CylinderGeometry(0.075, 0.075, 0.24, 8)
            : new THREE.BoxGeometry(0.22, 0.26, 0.2),
          new THREE.MeshStandardMaterial({ color: c, roughness: 0.35 })
        );
        pkg.position.set(col * 0.33, sy + 0.16, 0.16);
        g.add(pkg);
      }
    }
    return g;
  }

  public createSurfboardRack(): THREE.Group {
    const g = new THREE.Group();
    const rail = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.08, 0.55), this.warmOakMat);
    rail.position.y = 0.06;
    const bar = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.07, 0.08), this.warmOakMat);
    bar.position.set(0, 0.95, -0.16);
    g.add(rail, bar);
    for (const sx of [-0.88, 0.88]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.0, 0.08), this.warmOakMat);
      post.position.set(sx, 0.5, -0.16);
      g.add(post);
    }

    const boardColors = [0x06b6d4, 0xf43f5e, 0xfbbf24];
    boardColors.forEach((bc, idx) => {
      const board = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.24, 1.55, 4, 10),
        new THREE.MeshPhysicalMaterial({ color: bc, roughness: 0.18, clearcoat: 0.95 })
      );
      board.scale.set(0.9, 1.0, 0.22);
      board.position.set((idx - 1) * 0.55, 1.04, 0.04);
      board.rotation.x = -0.18;
      board.castShadow = true;
      g.add(board);
    });
    return g;
  }

  public createPatioUmbrellaTable(umbrellaColor = 0x06b6d4): THREE.Group {
    const g = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 2.35, 10), this.chromeMat);
    pole.position.y = 1.18;
    const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.06, 16), this.marbleMat);
    tableTop.position.y = 0.76;
    tableTop.castShadow = true;
    tableTop.receiveShadow = true;
    const canopy = new THREE.Mesh(
      new THREE.ConeGeometry(1.45, 0.45, 8),
      new THREE.MeshStandardMaterial({ color: umbrellaColor, roughness: 0.78, side: THREE.DoubleSide })
    );
    canopy.position.y = 2.38;
    canopy.castShadow = true;
    g.add(pole, tableTop, canopy);

    const chairMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45 });
    for (const sx of [-0.92, 0.92]) {
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 0.42), chairMat);
      seat.position.set(sx, 0.44, 0);
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.46, 0.42), chairMat);
      back.position.set(sx > 0 ? sx + 0.18 : sx - 0.18, 0.68, 0);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.42, 8), this.chromeMat);
      leg.position.set(sx, 0.21, 0);
      g.add(seat, back, leg);
    }
    return g;
  }

  public createDJBooth(): THREE.Group {
    const g = new THREE.Group();
    const booth = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.05, 0.9), this.matteMetalMat);
    booth.position.y = 0.52;
    booth.castShadow = true;
    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(2.84, 0.1, 0.94),
      new THREE.MeshStandardMaterial({ color: 0xec4899, emissive: 0xec4899, emissiveIntensity: 1.7 })
    );
    trim.position.y = 0.98;
    const deckMat = new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.2, metalness: 0.6 });
    for (const tx of [-0.72, 0.72]) {
      const platter = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.04, 16), deckMat);
      platter.position.set(tx, 1.07, 0);
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.21, 0.015, 6, 16),
        new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x22d3ee, emissiveIntensity: 1.8 })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.set(tx, 1.09, 0);
      g.add(platter, ring);
    }
    const mixer = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.06, 0.44), this.chromeMat);
    mixer.position.set(0, 1.08, 0);
    g.add(booth, trim, mixer);
    return g;
  }

  /**
   * Builds a multi-part walkable 3D staircase (twin stringers, individual treads/risers, balusters, handrails)
   * and registers its StaircaseZone so players & NPCs smoothly climb from startY to endY along local +Z.
   */
  public addStaircase(
    ctx: InteriorContext,
    opts: {
      x: number;
      z: number;
      width: number;
      length: number;
      startY: number;
      endY: number;
      angleY: number;
      stepCount?: number;
      materialKind?: 'wood' | 'steel' | 'stone';
      railColor?: number;
    }
  ): void {
    const {
      x,
      z,
      width,
      length,
      startY,
      endY,
      angleY,
      stepCount = 12,
      materialKind = 'wood',
      railColor,
    } = opts;
    const rise = endY - startY;
    const stairGroup = new THREE.Group();
    stairGroup.position.set(x, startY, z);
    stairGroup.rotation.y = angleY;

    const treadMat =
      materialKind === 'steel'
        ? this.matteMetalMat
        : materialKind === 'stone'
        ? new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.78 })
        : this.warmOakMat;
    const stringerMat =
      materialKind === 'steel' ? this.chromeMat : materialKind === 'stone' ? this.matteMetalMat : this.darkWoodMat;
    const railMat = railColor
      ? new THREE.MeshStandardMaterial({ color: railColor, emissive: railColor, emissiveIntensity: 0.45, roughness: 0.25 })
      : materialKind === 'wood'
      ? this.darkWoodMat
      : this.chromeMat;

    const stepD = length / stepCount;
    const stepH = rise / stepCount;

    // Individual treads + risers
    const treadGeo = new THREE.BoxGeometry(width - 0.14, 0.08, stepD + 0.04);
    const riserGeo = new THREE.BoxGeometry(width - 0.18, Math.max(0.06, stepH), 0.05);
    for (let i = 0; i < stepCount; i++) {
      const sz = -length * 0.5 + (i + 0.5) * stepD;
      const sy = (i + 1) * stepH;
      const tread = new THREE.Mesh(treadGeo, treadMat);
      tread.position.set(0, sy - 0.04, sz);
      tread.castShadow = true;
      tread.receiveShadow = true;
      stairGroup.add(tread);

      const riser = new THREE.Mesh(riserGeo, stringerMat);
      riser.position.set(0, sy - stepH * 0.5 - 0.02, sz - stepD * 0.46);
      stairGroup.add(riser);
    }

    // Twin diagonal stringers & handrails
    const diagLen = Math.hypot(length, rise);
    const slopeAngle = Math.atan2(rise, length);
    const stringerGeo = new THREE.BoxGeometry(0.1, 0.24, diagLen);
    const railGeo = new THREE.BoxGeometry(0.07, 0.07, diagLen + 0.2);

    for (const sx of [-width * 0.47, width * 0.47]) {
      const stringer = new THREE.Mesh(stringerGeo, stringerMat);
      stringer.position.set(sx, rise * 0.5 - 0.08, 0);
      stringer.rotation.x = -slopeAngle;
      stringer.castShadow = true;
      stairGroup.add(stringer);

      const rail = new THREE.Mesh(railGeo, railMat);
      rail.position.set(sx, rise * 0.5 + 0.92, 0);
      rail.rotation.x = -slopeAngle;
      stairGroup.add(rail);

      // Baluster posts along staircase side
      for (let b = 0; b <= 4; b++) {
        const frac = b / 4;
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.96, 6), stringerMat);
        post.position.set(sx, frac * rise + 0.48, (frac - 0.5) * length);
        stairGroup.add(post);
      }
    }

    ctx.worldGroup.add(stairGroup);
    ctx.staircases.push({
      x,
      z,
      width,
      length,
      angleY,
      startY,
      endY,
    });
  }

  /**
   * Builds a walkable elevated 2nd-floor balcony or rooftop terrace with safety parapet railings
   * and optional glass balustrade. Automatically respects minY so players walk underneath cleanly!
   */
  public addWalkableDeck(
    ctx: InteriorContext,
    opts: {
      minX: number;
      maxX: number;
      minZ: number;
      maxZ: number;
      y: number;
      thickness?: number;
      deckColor?: number;
      railSides?: ('north' | 'south' | 'east' | 'west')[];
      openGap?: { side: 'north' | 'south' | 'east' | 'west'; min: number; max: number };
      glassRails?: boolean;
      neonAccent?: number;
    }
  ): void {
    const {
      minX,
      maxX,
      minZ,
      maxZ,
      y,
      thickness = 0.26,
      deckColor = 0x475569,
      railSides = [],
      openGap,
      glassRails = false,
      neonAccent,
    } = opts;
    const w = maxX - minX;
    const d = maxZ - minZ;
    const cx = (minX + maxX) * 0.5;
    const cz = (minZ + maxZ) * 0.5;

    const slab = new THREE.Mesh(
      new THREE.BoxGeometry(w, thickness, d),
      new THREE.MeshStandardMaterial({ color: deckColor, roughness: 0.65, metalness: 0.12 })
    );
    slab.position.set(cx, y - thickness * 0.5, cz);
    slab.castShadow = true;
    slab.receiveShadow = true;
    ctx.worldGroup.add(slab);

    ctx.walkableFloors.push({ minX, maxX, minZ, maxZ, y, thickness });

    const railH = 1.05;
    const railMat = glassRails ? this.glassPanelMat : this.matteMetalMat;
    const topRailMat = neonAccent
      ? new THREE.MeshStandardMaterial({ color: neonAccent, emissive: neonAccent, emissiveIntensity: 0.9, roughness: 0.25 })
      : this.chromeMat;

    const buildRailSpan = (rx1: number, rz1: number, rx2: number, rz2: number, alongX: boolean) => {
      const spanLen = alongX ? Math.abs(rx2 - rx1) : Math.abs(rz2 - rz1);
      if (spanLen < 0.35) return;
      const rcx = (rx1 + rx2) * 0.5;
      const rcz = (rz1 + rz2) * 0.5;
      const rw = alongX ? spanLen : 0.1;
      const rd = alongX ? 0.1 : spanLen;

      const panel = new THREE.Mesh(new THREE.BoxGeometry(rw, railH - 0.12, rd), railMat);
      panel.position.set(rcx, y + (railH - 0.12) * 0.5, rcz);
      const topBar = new THREE.Mesh(new THREE.BoxGeometry(alongX ? spanLen : 0.14, 0.08, alongX ? 0.14 : spanLen), topRailMat);
      topBar.position.set(rcx, y + railH - 0.04, rcz);
      ctx.worldGroup.add(panel, topBar);

      ctx.buildings.push({
        minX: rcx - Math.max(0.18, rw * 0.5),
        maxX: rcx + Math.max(0.18, rw * 0.5),
        minZ: rcz - Math.max(0.18, rd * 0.5),
        maxZ: rcz + Math.max(0.18, rd * 0.5),
        minY: y,
        height: y + railH + 0.4,
      });
    };

    for (const side of railSides) {
      if (side === 'north') {
        if (openGap?.side === 'north') {
          buildRailSpan(minX, minZ + 0.08, openGap.min, minZ + 0.08, true);
          buildRailSpan(openGap.max, minZ + 0.08, maxX, minZ + 0.08, true);
        } else {
          buildRailSpan(minX, minZ + 0.08, maxX, minZ + 0.08, true);
        }
      } else if (side === 'south') {
        if (openGap?.side === 'south') {
          buildRailSpan(minX, maxZ - 0.08, openGap.min, maxZ - 0.08, true);
          buildRailSpan(openGap.max, maxZ - 0.08, maxX, maxZ - 0.08, true);
        } else {
          buildRailSpan(minX, maxZ - 0.08, maxX, maxZ - 0.08, true);
        }
      } else if (side === 'west') {
        if (openGap?.side === 'west') {
          buildRailSpan(minX + 0.08, minZ, minX + 0.08, openGap.min, false);
          buildRailSpan(minX + 0.08, openGap.max, minX + 0.08, maxZ, false);
        } else {
          buildRailSpan(minX + 0.08, minZ, minX + 0.08, maxZ, false);
        }
      } else if (side === 'east') {
        if (openGap?.side === 'east') {
          buildRailSpan(maxX - 0.08, minZ, maxX - 0.08, openGap.min, false);
          buildRailSpan(maxX - 0.08, openGap.max, maxX - 0.08, maxZ, false);
        } else {
          buildRailSpan(maxX - 0.08, minZ, maxX - 0.08, maxZ, false);
        }
      }
    }
  }
}
