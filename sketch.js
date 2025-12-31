let opacity = 0;
let fadeIn = true;
let coordsAlpha = 255;
let fadeDirection = -1;
let started = false;
let transitionAlpha = 0;

let aranzazu = { lat: "4.534°N", lon: "75.479°W", name: "Aranzazu" };
let buenosaires = { lat: "34.603°S", lon: "58.381°W", name: "Buenos Aires" };

let stars = [];
let numStars = 150;

let ambientSound;
let soundStarted = false;
let soundVolume = 0.3;

let projects = [];
let hoveredProject = null;
let currentProject = null;

let pendulums = [];
let lightX, lightY;
let projectFadeIn = 0;

let linkButton = {
  x: 0,
  y: 0,
  w: 0,
  h: 0,
  url: "https://drive.google.com/file/d/1yL2QvPq_hwzPcitOmKqknmXWuNSKEuve/view?usp=sharing",
  hovered: false
};

let geografiaLinks = {
  pieza: "https://mpjgg.github.io/Geografia-de-la-ausencia/",
  post: "https://mariapaulajg.com/2025/08/05/geografia-de-la-ausencia-2025/"
};
let geografiaButtons = [];
let frameOverlay = [];

let telas = [];
let lampX, lampY;
let lampTremble = 0;
let todoLinks = {
  fotos: "https://drive.google.com/drive/folders/1Ehu2gTZnnU0oK8_XZFn4z0C-qPucYMSW?usp=sharing"
};
let todoButton = {};

let petals = [];
let plantStem = { x: 0, y: 0, growth: 0 };
let branches = [];
let santuarioLink = "https://mariapaulajg.com/2022/11/03/santuario/";
let santuarioButton = {};

let waterRipples = [];
let faces = [];
let lightParticles = [];
let flujoLink = "https://mariapaulajg.com/2023/02/06/el-flujo-de-lo-intimo/";
let flujoButton = {};

let spacing = {
  top: 0,
  bottom: 0,
  buttonHeight: 35,
  textStart: 0,
  buttonY: 0,
  escY: 0
};

let volumeSlider = {
  x: 0,
  y: 0,
  w: 80,
  h: 4,
  knobX: 0,
  knobRadius: 6,
  hovered: false,
  dragging: false
};

let creditLink = {
  x: 0,
  y: 0,
  w: 0,
  h: 0,
  hovered: false,
  url: "https://www.mariapaulajg.com"
};

function preload() {
  ambientSound = loadSound('noche.mp3');
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER, CENTER);
  
  calculateSpacing();
  updateUIPositions();
  
  for (let i = 0; i < numStars; i++) {
    stars.push({
      x: random(width),
      y: random(height),
      size: random(0.5, 2),
      brightness: random(100, 255),
      twinkleSpeed: random(0.01, 0.03)
    });
  }
  
  createProjects();
  
  userStartAudio();
}

function calculateSpacing() {
  spacing.top = max(80, height * 0.1);
  spacing.bottom = max(220, height * 0.3);
  spacing.buttonY = height - max(60, height * 0.08);
  spacing.escY = spacing.buttonY + spacing.buttonHeight + 12;
  spacing.textStart = height - spacing.bottom + 20;
}

function updateUIPositions() {
  volumeSlider.x = 25;
  volumeSlider.y = height - 30;
  volumeSlider.knobX = volumeSlider.x + (soundVolume * volumeSlider.w);
  
  creditLink.x = width - 280;
  creditLink.y = 20;
  creditLink.w = 260;
  creditLink.h = 40;
}

function getUIColors() {
  let colors = {
    primary: [200, 210, 255],
    secondary: [180, 190, 255],
    tertiary: [150, 170, 220],
    alpha: 0.7
  };
  
  if (currentProject === 0) {
    colors.primary = [200, 210, 255];
    colors.secondary = [180, 190, 255];
    colors.tertiary = [150, 170, 220];
    colors.alpha = 0.6;
  } else if (currentProject === 1) {
    colors.primary = [200, 190, 170];
    colors.secondary = [180, 170, 160];
    colors.tertiary = [150, 140, 130];
    colors.alpha = 0.6;
  } else if (currentProject === 2) {
    colors.primary = [150, 170, 220];
    colors.secondary = [120, 140, 200];
    colors.tertiary = [100, 120, 180];
    colors.alpha = 0.6;
  } else if (currentProject === 3) {
    colors.primary = [180, 200, 160];
    colors.secondary = [160, 180, 140];
    colors.tertiary = [140, 180, 120];
    colors.alpha = 0.6;
  } else if (currentProject === 4) {
    colors.primary = [160, 200, 220];
    colors.secondary = [140, 180, 200];
    colors.tertiary = [120, 180, 200];
    colors.alpha = 0.6;
  }
  
  return colors;
}

function createProjects() {
  projects = [
    {
      id: 0,
      title: "La máquina de los recuerdos",
      subtitle: "luz · sombra · orientación",
      x: width * 0.25,
      y: height * 0.3,
      size: 15,
      brightness: 0
    },
    {
      id: 1,
      title: "Todo lo que no fui",
      subtitle: "materialidad · archivo textil",
      x: width * 0.7,
      y: height * 0.25,
      size: 15,
      brightness: 0
    },
    {
      id: 2,
      title: "Geografía de la ausencia",
      subtitle: "navegación · frames · infinitud",
      x: width * 0.5,
      y: height * 0.5,
      size: 20,
      brightness: 0
    },
    {
      id: 3,
      title: "Santuario",
      subtitle: "atención · crecimiento · entropía",
      x: width * 0.3,
      y: height * 0.7,
      size: 15,
      brightness: 0
    },
    {
      id: 4,
      title: "El flujo de lo íntimo",
      subtitle: "migración · agua · intimidad",
      x: width * 0.75,
      y: height * 0.65,
      size: 15,
      brightness: 0
    }
  ];
}

function createPendulums() {
  pendulums = [];
  
  let centerY = height * 0.35;
  
  let positions = [
    { x: width * 0.3, y: centerY - 50 },
    { x: width * 0.4, y: centerY - 30 },
    { x: width * 0.5, y: centerY - 50 },
    { x: width * 0.6, y: centerY - 30 },
    { x: width * 0.7, y: centerY - 50 }
  ];
  
  for (let i = 0; i < positions.length; i++) {
    pendulums.push({
      anchorX: positions[i].x,
      anchorY: positions[i].y,
      length: random(100, 150),
      angle: random(-PI/4, PI/4),
      angleVel: 0,
      angleAcc: 0,
      damping: 0.995,
      gravity: 0.4,
      bobSize: random(15, 25)
    });
  }
}

function createFrameOverlay() {
  frameOverlay = [];
  
  let centerY = height * 0.4;
  let rangeY = height * 0.3;
  
  for (let i = 0; i < 15; i++) {
    frameOverlay.push({
      x: random(width * 0.15, width * 0.85),
      y: random(centerY - rangeY/2, centerY + rangeY/2),
      w: random(60, 150),
      h: random(50, 120),
      opacity: random(50, 150),
      speed: random(0.2, 0.8),
      angle: random(TWO_PI)
    });
  }
}

function createTelas() {
  telas = [];
  
  let nombres = [
    { nombre: "Dolores", fecha: "1948", lugar: "Aranzazu" },
    { nombre: "Teodomiro", fecha: "1919", lugar: "Aranzazu" },
    { nombre: "María Guadalupe", fecha: "1921", lugar: "Aranzazu" },
    { nombre: "Jesús María", fecha: "1916", lugar: "Aranzazu" },
    { nombre: "Juan de Jesús", fecha: "1889", lugar: "Aranzazu" },
    { nombre: "Clara Rosa", fecha: "1891", lugar: "Aranzazu" },
    { nombre: "Vicente", fecha: "1862", lugar: "Aranzazu" },
    { nombre: "María Engracia", fecha: "1865", lugar: "Aranzazu" },
    { nombre: "Antonio Estanislao", fecha: "1858", lugar: "Aranzazu" },
    { nombre: "María de Jesús", fecha: "1861", lugar: "Aranzazu" },
    { nombre: "Agapito Federico", fecha: "1887", lugar: "Aranzazu" },
    { nombre: "María Josefa", fecha: "1890", lugar: "Aranzazu" },
    { nombre: "Alejo Ramón", fecha: "1895", lugar: "Aranzazu" },
    { nombre: "María de los Ángeles", fecha: "1898", lugar: "Aranzazu" }
  ];
  
  let availableHeight = height - spacing.top - spacing.bottom;
  let startY = spacing.top + 40;
  let cols = min(5, floor(width / 140));
  let rows = ceil(14 / cols);
  let cellWidth = width / (cols + 1);
  
  for (let i = 0; i < 14; i++) {
    let col = i % cols;
    let row = floor(i / cols);
    
    telas.push({
      x: cellWidth * (col + 0.7),
      y: startY + row * (availableHeight / (rows + 1)),
      w: min(120, cellWidth * 0.8),
      h: min(160, availableHeight / (rows + 2)),
      nombre: nombres[i].nombre,
      fecha: nombres[i].fecha,
      lugar: nombres[i].lugar,
      opacity: 0
    });
  }
}

function createPetals() {
  petals = [];
  
  for (let i = 0; i < 80; i++) {
    petals.push({
      x: random(width),
      y: random(-height, 0),
      vx: random(-0.5, 0.5),
      vy: random(1, 3),
      size: random(8, 20),
      rotation: random(TWO_PI),
      rotSpeed: random(-0.02, 0.02),
      color: random([
        [120, 180, 100],
        [150, 200, 130],
        [100, 160, 90],
        [140, 190, 110]
      ]),
      organizing: false,
      targetX: 0,
      targetY: 0
    });
  }
  
  plantStem.x = width / 2;
  plantStem.y = height - spacing.bottom - 80;
  plantStem.growth = 0;
  
  branches = [];
}

function createWater() {
  waterRipples = [];
  faces = [];
  lightParticles = [];
  
  let centerY = height * 0.4;
  let rangeY = height * 0.25;
  
  for (let i = 0; i < 30; i++) {
    lightParticles.push({
      x: random(width * 0.2, width * 0.8),
      y: random(centerY - rangeY/2, centerY + rangeY/2),
      vx: random(-0.3, 0.3),
      vy: random(-0.5, 0.5),
      size: random(2, 6),
      brightness: random(150, 255),
      twinkle: random(0.02, 0.05)
    });
  }
  
  for (let i = 0; i < 5; i++) {
    faces.push({
      x: random(width * 0.3, width * 0.7),
      y: random(centerY - rangeY/3, centerY + rangeY/3),
      size: random(60, 120),
      opacity: 0,
      fadeDirection: 1,
      maxOpacity: random(80, 150)
    });
  }
}

function updatePendulums() {
  for (let p of pendulums) {
    p.angleAcc = (-1 * p.gravity / p.length) * sin(p.angle);
    p.angleVel += p.angleAcc;
    p.angleVel *= p.damping;
    p.angle += p.angleVel;
  }
}

function drawShadow(objX, objY, objSize) {
  let shadowAngle = atan2(objY - lightY, objX - lightX);
  
  let distToLight = dist(lightX, lightY, objX, objY);
  let shadowLength = map(distToLight, 0, width, 50, 300);
  shadowLength = constrain(shadowLength, 50, 400);
  
  let shadowX = objX + cos(shadowAngle) * shadowLength;
  let shadowY = objY + sin(shadowAngle) * shadowLength;
  
  push();
  noStroke();
  
  for (let i = 0; i < 20; i++) {
    let inter = i / 20;
    let x = lerp(objX, shadowX, inter);
    let y = lerp(objY, shadowY, inter);
    let size = lerp(objSize, objSize * 0.2, inter);
    let alpha = lerp(100, 0, inter);
    
    fill(0, 0, 50, alpha);
    ellipse(x, y, size, size);
  }
  pop();
}

function drawVolumeSlider() {
  let colors = getUIColors();
  
  volumeSlider.hovered = mouseX > volumeSlider.x - 10 && 
                         mouseX < volumeSlider.x + volumeSlider.w + 10 &&
                         mouseY > volumeSlider.y - 15 && 
                         mouseY < volumeSlider.y + 15;
  
  push();
  
  let baseAlpha = colors.alpha * 255 * 0.6;
  
  stroke(colors.secondary[0], colors.secondary[1], colors.secondary[2], baseAlpha);
  strokeWeight(volumeSlider.h);
  strokeCap(ROUND);
  line(volumeSlider.x, volumeSlider.y, volumeSlider.x + volumeSlider.w, volumeSlider.y);
  
  stroke(colors.tertiary[0], colors.tertiary[1], colors.tertiary[2], baseAlpha * 1.3);
  strokeWeight(volumeSlider.h);
  line(volumeSlider.x, volumeSlider.y, volumeSlider.knobX, volumeSlider.y);
  
  if (volumeSlider.hovered || volumeSlider.dragging) {
    fill(colors.primary[0], colors.primary[1], colors.primary[2], 255);
    stroke(colors.secondary[0], colors.secondary[1], colors.secondary[2], baseAlpha * 2);
    strokeWeight(2);
    cursor(HAND);
  } else {
    fill(colors.primary[0], colors.primary[1], colors.primary[2], baseAlpha * 1.5);
    noStroke();
  }
  
  ellipse(volumeSlider.knobX, volumeSlider.y, volumeSlider.knobRadius * 2, volumeSlider.knobRadius * 2);
  
  pop();
  
  push();
  textAlign(LEFT, CENTER);
  fill(colors.secondary[0], colors.secondary[1], colors.secondary[2], baseAlpha * 0.8);
  textFont('Courier New');
  textSize(8);
  text("VOL", volumeSlider.x + volumeSlider.w + 8, volumeSlider.y);
  pop();
}

function drawCredits() {
  let colors = getUIColors();
  let baseAlpha = colors.alpha * 255;
  
  creditLink.hovered = mouseX > creditLink.x && 
                       mouseX < creditLink.x + creditLink.w &&
                       mouseY > creditLink.y && 
                       mouseY < creditLink.y + creditLink.h;
  
  push();
  textAlign(RIGHT, TOP);
  
  fill(colors.secondary[0], colors.secondary[1], colors.secondary[2], baseAlpha * 0.7);
  textFont('Courier New');
  textSize(9);
  text("Aplicación para Residencia de Cielos Oscuros", width - 20, creditLink.y);
  
  if (creditLink.hovered) {
    fill(colors.primary[0], colors.primary[1], colors.primary[2], 255);
    cursor(HAND);
  } else {
    fill(colors.primary[0], colors.primary[1], colors.primary[2], baseAlpha * 0.8);
  }
  
  textSize(10);
  text("María Paula Jaramillo Gómez", width - 20, creditLink.y + 12);
  
  pop();
}

function draw() {
  background(5, 8, 15);
  
  drawStars();
  
  if (!started) {
    drawIntro();
  } else {
    drawTransition();
  }
  
  drawVolumeSlider();
  drawCredits();
}

function drawStars() {
  push();
  noStroke();
  for (let star of stars) {
    let twinkle = map(sin(frameCount * star.twinkleSpeed), -1, 1, 0.3, 1);
    let alpha = star.brightness * twinkle * 0.6;
    
    fill(255, 255, 240, alpha);
    ellipse(star.x, star.y, star.size, star.size);
  }
  pop();
}

function drawIntro() {
  coordsAlpha += fadeDirection * 2;
  
  if (coordsAlpha <= 100) {
    fadeDirection = 1;
  } else if (coordsAlpha >= 255) {
    fadeDirection = -1;
  }
  
  if (fadeIn && opacity < 255) {
    opacity += 1;
  }
  
  push();
  
  fill(255, coordsAlpha);
  textFont('Courier New');
  textSize(16);
  text(aranzazu.lat + ", " + aranzazu.lon, width/2, height/2 - 80);
  
  textSize(12);
  fill(180, 190, 255, coordsAlpha * 0.7);
  text(aranzazu.name, width/2, height/2 - 55);
  
  fill(255, opacity);
  textFont('Georgia');
  textSize(48);
  textStyle(ITALIC);
  text("Entre dos cielos", width/2, height/2);
  
  fill(255, coordsAlpha);
  textFont('Courier New');
  textSize(16);
  text(buenosaires.lat + ", " + buenosaires.lon, width/2, height/2 + 80);
  
  textSize(12);
  fill(180, 190, 255, coordsAlpha * 0.7);
  text(buenosaires.name, width/2, height/2 + 105);
  
  pop();
  
  if (opacity >= 250) {
    push();
    let pulseAlpha = map(sin(frameCount * 0.03), -1, 1, 100, 200);
    fill(255, pulseAlpha);
    textFont('Courier New');
    textSize(14);
    
    if (!soundStarted) {
      text("[ click para comenzar ]", width/2, height - 80);
    } else {
      text("[ click para entrar ]", width/2, height - 80);
    }
    pop();
  }
}

function drawTransition() {
  transitionAlpha += 3;
  
  if (transitionAlpha < 255) {
    push();
    let dispersion = map(transitionAlpha, 0, 255, 0, 200);
    
    for (let i = 0; i < 5; i++) {
      let angle = map(i, 0, 5, 0, TWO_PI);
      let x = width/2 + cos(angle) * dispersion;
      let y = height/2 + sin(angle) * dispersion;
      let alpha = 255 - transitionAlpha;
      
      fill(255, alpha);
      ellipse(x, y, 3, 3);
    }
    pop();
  } else {
    if (currentProject === null) {
      drawNavigation();
    } else {
      drawProject(currentProject);
    }
  }
}

function drawNavigation() {
  for (let p of projects) {
    if (p.brightness < 255) {
      p.brightness += 3;
    }
  }
  
  hoveredProject = null;
  for (let p of projects) {
    let d = dist(mouseX, mouseY, p.x, p.y);
    if (d < p.size * 2) {
      hoveredProject = p;
    }
  }
  
  push();
  stroke(100, 120, 180, 80);
  strokeWeight(1);
  noFill();
  
  beginShape();
  for (let p of projects) {
    vertex(p.x, p.y);
  }
  endShape(CLOSE);
  pop();
  
  for (let p of projects) {
    push();
    
    let currentSize = p.size;
    let glow = 0;
    
    if (hoveredProject && hoveredProject.id === p.id) {
      currentSize = p.size * 1.5;
      glow = 50;
      cursor(HAND);
    }
    
    if (glow > 0) {
      noStroke();
      fill(200, 220, 255, glow);
      ellipse(p.x, p.y, currentSize * 3, currentSize * 3);
    }
    
    noStroke();
    fill(255, 255, 240, p.brightness);
    ellipse(p.x, p.y, currentSize, currentSize);
    
    fill(255, 255, 240, p.brightness * 0.6);
    for (let i = 0; i < 4; i++) {
      let angle = (PI / 2) * i;
      let px = p.x + cos(angle) * currentSize * 0.8;
      let py = p.y + sin(angle) * currentSize * 0.8;
      ellipse(px, py, currentSize * 0.3, currentSize * 0.3);
    }
    
    pop();
  }
  
  if (hoveredProject) {
    push();
    fill(255, hoveredProject.brightness);
    textFont('Georgia');
    textSize(24);
    textStyle(ITALIC);
    text(hoveredProject.title, width/2, height - 100);
    
    textSize(14);
    textStyle(NORMAL);
    fill(180, 190, 255, hoveredProject.brightness * 0.8);
    text(hoveredProject.subtitle, width/2, height - 70);
    pop();
  } else {
    cursor(ARROW);
  }
  
  push();
  let pulseAlpha = map(sin(frameCount * 0.03), -1, 1, 100, 200);
  fill(255, pulseAlpha);
  textFont('Courier New');
  textSize(12);
  text("[ Navega la constelación ]", width/2, height - 30);
  pop();
}

function drawProject(projectId) {
  let p = projects[projectId];
  
  if (projectFadeIn < 255) {
    projectFadeIn += 3;
  }
  
  if (projectId === 0) {
    drawMaquinaRecuerdos();
  } else if (projectId === 1) {
    drawTodoLoQueNoFui();
  } else if (projectId === 2) {
    drawGeografiaAusencia();
  } else if (projectId === 3) {
    drawSantuario();
  } else if (projectId === 4) {
    drawFlujoIntimo();
  }
  
  push();
  fill(255, projectFadeIn * 0.6);
  textFont('Courier New');
  textSize(12);
  text("[ ESC para volver ]", width/2, spacing.escY);
  pop();
}

function drawMaquinaRecuerdos() {
  lightX = mouseX;
  lightY = mouseY;
  
  updatePendulums();
  
  push();
  noStroke();
  for (let i = 5; i > 0; i--) {
    let alpha = map(i, 0, 5, 0, 30);
    fill(255, 255, 200, alpha);
    ellipse(lightX, lightY, i * 40, i * 40);
  }
  pop();
  
  for (let p of pendulums) {
    let bobX = p.anchorX + sin(p.angle) * p.length;
    let bobY = p.anchorY + cos(p.angle) * p.length;
    
    drawShadow(bobX, bobY, p.bobSize);
  }
  
  for (let p of pendulums) {
    let bobX = p.anchorX + sin(p.angle) * p.length;
    let bobY = p.anchorY + cos(p.angle) * p.length;
    
    push();
    
    stroke(150, 160, 200, projectFadeIn * 0.5);
    strokeWeight(1);
    line(p.anchorX, p.anchorY, bobX, bobY);
    
    noStroke();
    fill(200, 210, 255, projectFadeIn * 0.7);
    ellipse(p.anchorX, p.anchorY, 6, 6);
    
    let distToLight = dist(lightX, lightY, bobX, bobY);
    let brightness = map(distToLight, 0, width/2, 255, 100);
    brightness = constrain(brightness, 100, 255);
    
    fill(brightness, brightness - 20, brightness - 40, projectFadeIn);
    ellipse(bobX, bobY, p.bobSize, p.bobSize);
    
    fill(255, 255, 200, projectFadeIn * 0.5);
    ellipse(bobX - 3, bobY - 3, p.bobSize * 0.3, p.bobSize * 0.3);
    
    pop();
  }
  
  push();
  fill(255, projectFadeIn);
  textFont('Georgia');
  textSize(min(28, width * 0.04));
  textStyle(ITALIC);
  text("La máquina de los recuerdos", width/2, spacing.top - 20);
  
  textSize(min(14, width * 0.022));
  textStyle(NORMAL);
  fill(200, 210, 255, projectFadeIn * 0.9);
  textAlign(CENTER);
  
  let textY = spacing.textStart;
  text("Lámparas-péndulo que proyectan sombras cambiantes.", width/2, textY);
  text("Las muertas no tienen cuerpo, pero sí sombra.", width/2, textY + 20);
  text("La luz oscila. Las formas nunca son fijas.", width/2, textY + 40);
  text("Como mirar el cielo: siempre el mismo, siempre distinto.", width/2, textY + 60);
  
  fill(180, 190, 255, projectFadeIn * 0.6);
  textFont('Courier New');
  textSize(min(11, width * 0.018));
  text("[ mueve el mouse para cambiar la luz ]", width/2, textY + 88);
  
  pop();
  
  drawLinkButton();
}

function drawLinkButton() {
  linkButton.w = min(280, width * 0.7);
  linkButton.h = spacing.buttonHeight;
  linkButton.x = width/2 - linkButton.w/2;
  linkButton.y = spacing.buttonY;
  
  linkButton.hovered = mouseX > linkButton.x && 
                       mouseX < linkButton.x + linkButton.w &&
                       mouseY > linkButton.y && 
                       mouseY < linkButton.y + linkButton.h;
  
  push();
  
  if (linkButton.hovered) {
    cursor(HAND);
    fill(100, 120, 180, projectFadeIn * 0.4);
    stroke(150, 170, 220, projectFadeIn * 0.8);
  } else {
    fill(50, 60, 100, projectFadeIn * 0.2);
    stroke(100, 120, 180, projectFadeIn * 0.5);
  }
  
  strokeWeight(1);
  rect(linkButton.x, linkButton.y, linkButton.w, linkButton.h, 5);
  
  noStroke();
  if (linkButton.hovered) {
    fill(255, projectFadeIn);
  } else {
    fill(200, 210, 255, projectFadeIn * 0.8);
  }
  
  textFont('Courier New');
  textSize(min(13, width * 0.02));
  textAlign(CENTER, CENTER);
  text("[ ver documentación completa ]", width/2, linkButton.y + linkButton.h/2);
  
  pop();
}

function drawTodoLoQueNoFui() {
  background(3, 5, 10);
  
  lampX = mouseX;
  lampY = mouseY;
  
  lampTremble = sin(frameCount * 0.1) * 2;
  
  push();
  fill(150, 160, 180, projectFadeIn * 0.7);
  textFont('Courier New');
  textSize(min(11, width * 0.018));
  textAlign(CENTER);
  text("Esta es una representación digital de una instalación física que ya no existe.", width/2, 25);
  text("La pieza consistió en 14 telas con partidas parroquiales transferidas y bordadas,", width/2, 42);
  text("exploradas en la oscuridad con una lámpara de frasco de mermelada.", width/2, 59);
  pop();
  
  for (let t of telas) {
    let d = dist(lampX, lampY, t.x + t.w/2, t.y + t.h/2);
    let lightRadius = min(180, width * 0.25);
    
    if (d < lightRadius) {
      t.opacity = map(d, 0, lightRadius, projectFadeIn, 0);
    } else {
      t.opacity = 0;
    }
    
    if (t.opacity > 10) {
      push();
      
      fill(200, 190, 170, t.opacity * 0.3);
      stroke(180, 170, 150, t.opacity * 0.5);
      strokeWeight(1);
      rect(t.x, t.y, t.w, t.h);
      
      noStroke();
      fill(80, 70, 60, t.opacity * 0.6);
      textFont('Georgia');
      textSize(min(16, t.w * 0.13));
      textStyle(ITALIC);
      textAlign(CENTER, CENTER);
      
      text(t.nombre, t.x + t.w/2, t.y + t.h/2 - 20);
      
      stroke(100, 90, 80, t.opacity * 0.4);
      strokeWeight(1);
      drawingContext.setLineDash([3, 6]);
      
      line(t.x + 15, t.y + t.h/2 + 10, t.x + t.w - 15, t.y + t.h/2 + 10);
      
      drawingContext.setLineDash([]);
      
      fill(60, 50, 40, t.opacity * 0.7);
      textFont('Courier New');
      textSize(min(10, t.w * 0.08));
      text(t.fecha, t.x + t.w/2, t.y + t.h/2 + 10);
      text(t.lugar, t.x + t.w/2, t.y + t.h/2 + 30);
      
      stroke(80, 70, 60, t.opacity * 0.5);
      strokeWeight(2);
      point(t.x + 10, t.y + 10);
      point(t.x + t.w - 10, t.y + 10);
      point(t.x + 10, t.y + t.h - 10);
      point(t.x + t.w - 10, t.y + t.h - 10);
      
      pop();
    }
  }
  
  push();
  noFill();
  
  for (let i = 5; i > 0; i--) {
    let alpha = map(i, 0, 5, 0, 40) * (projectFadeIn / 255);
    stroke(255, 240, 200, alpha);
    strokeWeight(i * 8);
    let radius = min(180, width * 0.25) - (5 - i) * 15;
    ellipse(lampX + lampTremble, lampY, radius * 2, radius * 2);
  }
  
  stroke(255, 245, 220, projectFadeIn * 0.15);
  strokeWeight(1);
  for (let angle = 0; angle < TWO_PI; angle += PI / 8) {
    let x1 = lampX + cos(angle) * 30;
    let y1 = lampY + sin(angle) * 30;
    let x2 = lampX + cos(angle) * 60;
    let y2 = lampY + sin(angle) * 60;
    line(x1, y1, x2, y2);
  }
  
  fill(255, 240, 200, projectFadeIn * 0.8);
  noStroke();
  ellipse(lampX + lampTremble, lampY, 12, 12);
  
  pop();
  
  push();
  fill(200, 210, 220, projectFadeIn * 0.8);
  textFont('Georgia');
  textSize(min(24, width * 0.035));
  textStyle(ITALIC);
  textAlign(CENTER);
  text("Todo lo que no fui", width/2, spacing.top + 15);
  pop();
  
  push();
  fill(150, 160, 180, projectFadeIn * 0.6);
  textFont('Courier New');
  textSize(min(11, width * 0.018));
  textAlign(CENTER);
  text("[ mueve el mouse para buscar en la oscuridad ]", width/2, spacing.textStart + 15);
  pop();
  
  drawTodoButton();
}

function drawTodoButton() {
  todoButton.w = min(420, width * 0.85);
  todoButton.h = spacing.buttonHeight;
  todoButton.x = width/2 - todoButton.w/2;
  todoButton.y = spacing.buttonY;
  
  todoButton.hovered = mouseX > todoButton.x && 
                       mouseX < todoButton.x + todoButton.w &&
                       mouseY > todoButton.y && 
                       mouseY < todoButton.y + todoButton.h;
  
  push();
  
  if (todoButton.hovered) {
    cursor(HAND);
    fill(100, 90, 80, projectFadeIn * 0.4);
    stroke(150, 140, 130, projectFadeIn * 0.8);
  } else {
    fill(50, 45, 40, projectFadeIn * 0.2);
    stroke(100, 90, 80, projectFadeIn * 0.5);
  }
  
  strokeWeight(1);
  rect(todoButton.x, todoButton.y, todoButton.w, todoButton.h, 5);
  
  noStroke();
  if (todoButton.hovered) {
    fill(220, 210, 200, projectFadeIn);
  } else {
    fill(180, 170, 160, projectFadeIn * 0.8);
  }
  
  textFont('Courier New');
  textSize(min(13, width * 0.02));
  textAlign(CENTER, CENTER);
  text("[ registro fotográfico de las partidas intervenidas ]", width/2, todoButton.y + todoButton.h/2);
  
  pop();
}

function drawGeografiaAusencia() {
  for (let f of frameOverlay) {
    f.angle += 0.002;
    f.x += cos(f.angle) * f.speed;
    f.y += sin(f.angle) * f.speed;
    
    if (f.x < 0) f.x = width;
    if (f.x > width) f.x = 0;
    if (f.y < spacing.top) f.y = height - spacing.bottom;
    if (f.y > height - spacing.bottom) f.y = spacing.top;
  }
  
  push();
  noFill();
  for (let f of frameOverlay) {
    stroke(100, 120, 180, f.opacity * (projectFadeIn / 255) * 0.3);
    strokeWeight(1);
    rect(f.x, f.y, f.w, f.h);
    
    stroke(150, 170, 220, f.opacity * (projectFadeIn / 255) * 0.2);
    line(f.x, f.y, f.x + f.w, f.y + f.h);
  }
  pop();
  
  push();
  fill(255, projectFadeIn);
  textFont('Georgia');
  textSize(min(28, width * 0.04));
  textStyle(ITALIC);
  text("Geografía de la ausencia", width/2, spacing.top - 20);
  pop();
  
  let iframeW = min(width * 0.7, 600);
  let iframeH = min(height * 0.35, 300);
  let iframeX = width/2 - iframeW/2;
  let iframeY = height * 0.35 - iframeH/2;
  
  push();
  fill(20, 25, 40, projectFadeIn * 0.8);
  stroke(100, 120, 180, projectFadeIn * 0.6);
  strokeWeight(2);
  rect(iframeX, iframeY, iframeW, iframeH);
  
  fill(150, 160, 200, projectFadeIn * 0.8);
  textFont('Courier New');
  textSize(min(14, width * 0.022));
  textAlign(CENTER, CENTER);
  text("[ pieza web interactiva ]", width/2, iframeY + iframeH/2 - 20);
  
  textSize(min(12, width * 0.019));
  fill(120, 130, 160, projectFadeIn * 0.6);
  text("Frames infinitos · Estética vernacular", width/2, iframeY + iframeH/2 + 10);
  text("Haz click en los botones abajo para explorar", width/2, iframeY + iframeH/2 + 30);
  pop();
  
  push();
  textAlign(CENTER);
  fill(200, 210, 255, projectFadeIn * 0.9);
  textFont('Georgia');
  textSize(min(14, width * 0.022));
  textStyle(NORMAL);
  
  let textY = spacing.textStart;
  text("Fanzine web de frames infinitos.", width/2, textY);
  text("Navegar la ausencia como quien busca una dirección", width/2, textY + 20);
  text("en un mapa donde faltan calles.", width/2, textY + 40);
  text("Cartografías de lo inaccesible.", width/2, textY + 60);
  pop();
  
  drawGeografiaButtons();
}

function drawGeografiaButtons() {
  let btnW = min(280, width * 0.38);
  let gap = min(20, width * 0.03);
  
  let button1 = {
    x: width/2 - btnW - gap/2,
    y: spacing.buttonY,
    w: btnW,
    h: spacing.buttonHeight,
    label: "[ explorar pieza web ]",
    url: geografiaLinks.pieza
  };
  
  let button2 = {
    x: width/2 + gap/2,
    y: spacing.buttonY,
    w: btnW,
    h: spacing.buttonHeight,
    label: "[ leer sobre el proyecto ]",
    url: geografiaLinks.post
  };
  
  geografiaButtons = [button1, button2];
  
  for (let btn of geografiaButtons) {
    btn.hovered = mouseX > btn.x && 
                  mouseX < btn.x + btn.w &&
                  mouseY > btn.y && 
                  mouseY < btn.y + btn.h;
    
    push();
    
    if (btn.hovered) {
      cursor(HAND);
      fill(100, 120, 180, projectFadeIn * 0.4);
      stroke(150, 170, 220, projectFadeIn * 0.8);
    } else {
      fill(50, 60, 100, projectFadeIn * 0.2);
      stroke(100, 120, 180, projectFadeIn * 0.5);
    }
    
    strokeWeight(1);
    rect(btn.x, btn.y, btn.w, btn.h, 5);
    
    noStroke();
    if (btn.hovered) {
      fill(255, projectFadeIn);
    } else {
      fill(200, 210, 255, projectFadeIn * 0.8);
    }
    
    textFont('Courier New');
    textSize(min(13, width * 0.02));
    textAlign(CENTER, CENTER);
    text(btn.label, btn.x + btn.w/2, btn.y + btn.h/2);
    
    pop();
  }
  
  let anyHovered = geografiaButtons.some(btn => btn.hovered);
  if (!anyHovered && currentProject === 2) {
    cursor(ARROW);
  }
}

function drawSantuario() {
  background(10, 15, 12);
  
  let distToPlant = dist(mouseX, mouseY, plantStem.x, plantStem.y);
  let isNearPlant = distToPlant < min(150, width * 0.2);
  
  for (let petal of petals) {
    if (isNearPlant) {
      petal.organizing = true;
      
      if (petal.targetX === 0 && petal.targetY === 0) {
        let angle = random(TWO_PI);
        let radius = random(20, 100);
        petal.targetX = plantStem.x + cos(angle) * radius;
        petal.targetY = plantStem.y - random(50, 200);
      }
      
      petal.x = lerp(petal.x, petal.targetX, 0.05);
      petal.y = lerp(petal.y, petal.targetY, 0.05);
      
    } else {
      petal.organizing = false;
      petal.targetX = 0;
      petal.targetY = 0;
      
      petal.x += petal.vx;
      petal.y += petal.vy;
      petal.rotation += petal.rotSpeed;
      
      if (petal.y > height) {
        petal.y = -20;
        petal.x = random(width);
      }
      if (petal.x < 0) petal.x = width;
      if (petal.x > width) petal.x = 0;
    }
  }
  
  if (isNearPlant && plantStem.growth < 100) {
    plantStem.growth += 0.3;
  } else if (!isNearPlant && plantStem.growth > 0) {
    plantStem.growth -= 0.2;
  }
  plantStem.growth = constrain(plantStem.growth, 0, 100);
  
  push();
  for (let petal of petals) {
    push();
    translate(petal.x, petal.y);
    rotate(petal.rotation);
    
    let alpha = petal.organizing ? projectFadeIn * 0.8 : projectFadeIn * 0.6;
    fill(petal.color[0], petal.color[1], petal.color[2], alpha);
    noStroke();
    
    ellipse(0, 0, petal.size * 0.6, petal.size);
    
    pop();
  }
  pop();
  
  push();
  
  fill(80, 70, 60, projectFadeIn * 0.7);
  noStroke();
  rect(plantStem.x - 30, plantStem.y, 60, 40);
  
  fill(60, 50, 40, projectFadeIn * 0.8);
  rect(plantStem.x - 28, plantStem.y + 2, 56, 15);
  
  let stemHeight = map(plantStem.growth, 0, 100, 0, min(150, height * 0.2));
  stroke(100, 140, 80, projectFadeIn);
  strokeWeight(3);
  line(plantStem.x, plantStem.y, plantStem.x, plantStem.y - stemHeight);
  
  if (plantStem.growth > 20) {
    noStroke();
    fill(120, 160, 100, projectFadeIn * 0.8);
    
    let leafSize = map(plantStem.growth, 20, 100, 0, 25);
    ellipse(plantStem.x - 15, plantStem.y - stemHeight * 0.3, leafSize, leafSize * 1.5);
    ellipse(plantStem.x - 20, plantStem.y - stemHeight * 0.6, leafSize * 0.8, leafSize * 1.2);
    
    ellipse(plantStem.x + 15, plantStem.y - stemHeight * 0.4, leafSize, leafSize * 1.5);
    ellipse(plantStem.x + 20, plantStem.y - stemHeight * 0.7, leafSize * 0.8, leafSize * 1.2);
  }
  
  pop();
  
  if (isNearPlant) {
    push();
    noFill();
    stroke(120, 180, 100, projectFadeIn * 0.3);
    strokeWeight(2);
    ellipse(plantStem.x, plantStem.y, 300, 300);
    pop();
  }
  
  push();
  fill(200, 220, 180, projectFadeIn);
  textFont('Georgia');
  textSize(min(28, width * 0.04));
  textStyle(ITALIC);
  textAlign(CENTER);
  text("Santuario", width/2, spacing.top - 20);
  pop();
  
  push();
  fill(180, 200, 160, projectFadeIn * 0.9);
  textFont('Georgia');
  textSize(min(14, width * 0.022));
  textStyle(NORMAL);
  textAlign(CENTER);
  
  let textY = spacing.textStart;
  text("Videoinstalación interactiva sobre atención y crecimiento.", width/2, textY);
  text("Los pétalos caen en desorden.", width/2, textY + 20);
  text("Al acercarse a la planta, el caos se organiza.", width/2, textY + 40);
  text("La atención propicia el crecimiento.", width/2, textY + 60);
  
  fill(160, 180, 140, projectFadeIn * 0.7);
  textFont('Courier New');
  textSize(min(11, width * 0.018));
  text("[ acerca el mouse a la planta ]", width/2, textY + 88);
  
  pop();
  
  drawSantuarioButton();
}

function drawSantuarioButton() {
  santuarioButton.w = min(300, width * 0.7);
  santuarioButton.h = spacing.buttonHeight;
  santuarioButton.x = width/2 - santuarioButton.w/2;
  santuarioButton.y = spacing.buttonY;
  
  santuarioButton.hovered = mouseX > santuarioButton.x && 
                            mouseX < santuarioButton.x + santuarioButton.w &&
                            mouseY > santuarioButton.y && 
                            mouseY < santuarioButton.y + santuarioButton.h;
  
  push();
  
  if (santuarioButton.hovered) {
    cursor(HAND);
    fill(100, 140, 80, projectFadeIn * 0.4);
    stroke(140, 180, 120, projectFadeIn * 0.8);
  } else {
    fill(50, 70, 40, projectFadeIn * 0.2);
    stroke(100, 140, 80, projectFadeIn * 0.5);
  }
  
  strokeWeight(1);
  rect(santuarioButton.x, santuarioButton.y, santuarioButton.w, santuarioButton.h, 5);
  
  noStroke();
  if (santuarioButton.hovered) {
    fill(220, 240, 200, projectFadeIn);
  } else {
    fill(180, 200, 160, projectFadeIn * 0.8);
  }
  
  textFont('Courier New');
  textSize(min(13, width * 0.02));
  textAlign(CENTER, CENTER);
  text("[ explorar instalación completa ]", width/2, santuarioButton.y + santuarioButton.h/2);
  
  pop();
}

function drawFlujoIntimo() {
  background(8, 15, 20);
  
  for (let i = waterRipples.length - 1; i >= 0; i--) {
    let r = waterRipples[i];
    r.radius += 2;
    r.opacity -= 3;
    
    if (r.opacity <= 0) {
      waterRipples.splice(i, 1);
    } else {
      push();
      noFill();
      stroke(100, 180, 220, r.opacity);
      strokeWeight(2);
      ellipse(r.x, r.y, r.radius * 2, r.radius * 2);
      pop();
    }
  }
  
  for (let particle of lightParticles) {
    particle.x += particle.vx;
    particle.y += particle.vy;
    
    if (particle.x < width * 0.1 || particle.x > width * 0.9) particle.vx *= -1;
    if (particle.y < spacing.top || particle.y > height - spacing.bottom) particle.vy *= -1;
    
    let twinkle = map(sin(frameCount * particle.twinkle), -1, 1, 0.5, 1);
    
    push();
    noStroke();
    fill(150, 200, 255, particle.brightness * twinkle * (projectFadeIn / 255));
    ellipse(particle.x, particle.y, particle.size, particle.size);
    pop();
  }
  
  for (let face of faces) {
    face.opacity += face.fadeDirection * 0.5;
    
    if (face.opacity >= face.maxOpacity) {
      face.fadeDirection = -1;
    } else if (face.opacity <= 0) {
      face.fadeDirection = 1;
      face.x = random(width * 0.3, width * 0.7);
      face.y = random(height * 0.3, height * 0.55);
    }
    
    if (face.opacity > 0) {
      push();
      noStroke();
      fill(120, 180, 200, face.opacity * (projectFadeIn / 255));
      ellipse(face.x, face.y, face.size, face.size * 1.2);
      
      fill(80, 140, 160, face.opacity * 0.6 * (projectFadeIn / 255));
      ellipse(face.x - face.size * 0.15, face.y - face.size * 0.1, face.size * 0.15, face.size * 0.2);
      ellipse(face.x + face.size * 0.15, face.y - face.size * 0.1, face.size * 0.15, face.size * 0.2);
      
      pop();
    }
  }
  
  let bathtubW = min(width * 0.6, 500);
  let bathtubH = min(height * 0.3, 230);
  let bathtubX = width/2 - bathtubW/2;
  let bathtubY = height * 0.38 - bathtubH/2;
  
  push();
  fill(40, 80, 100, projectFadeIn * 0.3);
  stroke(80, 140, 160, projectFadeIn * 0.6);
  strokeWeight(3);
  rect(bathtubX, bathtubY, bathtubW, bathtubH, 20);
  
  fill(60, 120, 150, projectFadeIn * 0.15);
  noStroke();
  for (let i = 0; i < 5; i++) {
    let wave = sin(frameCount * 0.02 + i) * 3;
    rect(bathtubX, bathtubY + bathtubH * 0.6 + wave + i * 5, bathtubW, 8);
  }
  pop();
  
  push();
  fill(180, 220, 240, projectFadeIn);
  textFont('Georgia');
  textSize(min(28, width * 0.04));
  textStyle(ITALIC);
  textAlign(CENTER);
  text("El flujo de lo íntimo", width/2, spacing.top - 20);
  pop();
  
  push();
  fill(160, 200, 220, projectFadeIn * 0.9);
  textFont('Georgia');
  textSize(min(14, width * 0.022));
  textStyle(NORMAL);
  textAlign(CENTER);
  
  let textY = spacing.textStart;
  text("Historias de mujeres migrantes confluyen en el espacio de la bañera.", width/2, textY);
  text("Proyecciones y voces activadas por mecanismos poéticos.", width/2, textY + 20);
  text("El agua y la luz como ejes de regeneración.", width/2, textY + 40);
  text("Lo fluctuante. La intimidad.", width/2, textY + 60);
  
  fill(140, 180, 200, projectFadeIn * 0.7);
  textFont('Courier New');
  textSize(min(11, width * 0.018));
  text("[ click en el agua para crear ondas ]", width/2, textY + 88);
  
  pop();
  
  drawFlujoButton();
}

function drawFlujoButton() {
  flujoButton.w = min(280, width * 0.7);
  flujoButton.h = spacing.buttonHeight;
  flujoButton.x = width/2 - flujoButton.w/2;
  flujoButton.y = spacing.buttonY;
  
  flujoButton.hovered = mouseX > flujoButton.x && 
                        mouseX < flujoButton.x + flujoButton.w &&
                        mouseY > flujoButton.y && 
                        mouseY < flujoButton.y + flujoButton.h;
  
  push();
  
  if (flujoButton.hovered) {
    cursor(HAND);
    fill(80, 140, 160, projectFadeIn * 0.4);
    stroke(120, 180, 200, projectFadeIn * 0.8);
  } else {
    fill(40, 80, 100, projectFadeIn * 0.2);
    stroke(80, 140, 160, projectFadeIn * 0.5);
  }
  
  strokeWeight(1);
  rect(flujoButton.x, flujoButton.y, flujoButton.w, flujoButton.h, 5);
  
  noStroke();
  if (flujoButton.hovered) {
    fill(200, 230, 240, projectFadeIn);
  } else {
    fill(160, 200, 220, projectFadeIn * 0.8);
  }
  
  textFont('Courier New');
  textSize(min(13, width * 0.02));
  textAlign(CENTER, CENTER);
  text("[ ver instalación completa ]", width/2, flujoButton.y + flujoButton.h/2);
  
  pop();
}

function mousePressed() {
  if (!soundStarted && ambientSound) {
    ambientSound.loop();
    ambientSound.setVolume(soundVolume);
    soundStarted = true;
  }
  
  if (volumeSlider.hovered) {
    volumeSlider.dragging = true;
    return;
  }
  
  if (creditLink.hovered) {
    window.open(creditLink.url, '_blank');
    return;
  }
  
  if (!started && opacity >= 250) {
    started = true;
    return;
  }
  
  if (started && transitionAlpha >= 255 && currentProject === null && hoveredProject) {
    currentProject = hoveredProject.id;
    projectFadeIn = 0;
    
    if (hoveredProject.id === 0) {
      createPendulums();
    }
    
    if (hoveredProject.id === 1) {
      createTelas();
    }
    
    if (hoveredProject.id === 2) {
      createFrameOverlay();
    }
    
    if (hoveredProject.id === 3) {
      createPetals();
    }
    
    if (hoveredProject.id === 4) {
      createWater();
    }
    
    return;
  }
  
  if (currentProject === 0 && linkButton.hovered) {
    window.open(linkButton.url, '_blank');
    return;
  }
  
  if (currentProject === 1 && todoButton.hovered) {
    window.open(todoLinks.fotos, '_blank');
    return;
  }
  
  if (currentProject === 2) {
    for (let btn of geografiaButtons) {
      if (btn.hovered) {
        window.open(btn.url, '_blank');
        return;
      }
    }
  }
  
  if (currentProject === 3 && santuarioButton.hovered) {
    window.open(santuarioLink, '_blank');
    return;
  }
  
  if (currentProject === 4) {
    if (flujoButton.hovered) {
      window.open(flujoLink, '_blank');
      return;
    } else {
      waterRipples.push({
        x: mouseX,
        y: mouseY,
        radius: 10,
        opacity: 150
      });
    }
  }
}

function mouseDragged() {
  if (volumeSlider.dragging) {
    let newKnobX = constrain(mouseX, volumeSlider.x, volumeSlider.x + volumeSlider.w);
    volumeSlider.knobX = newKnobX;
    soundVolume = map(volumeSlider.knobX, volumeSlider.x, volumeSlider.x + volumeSlider.w, 0, 0.5);
    
    if (soundStarted) {
      ambientSound.setVolume(soundVolume);
    }
  }
}

function mouseReleased() {
  volumeSlider.dragging = false;
}

function keyPressed() {
  if (key === 'Escape' && currentProject !== null) {
    currentProject = null;
    projectFadeIn = 0;
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  calculateSpacing();
  updateUIPositions();
  
  for (let star of stars) {
    star.x = random(width);
    star.y = random(height);
  }
  
  createProjects();
  
  if (currentProject === 0) createPendulums();
  if (currentProject === 1) createTelas();
  if (currentProject === 2) createFrameOverlay();
  if (currentProject === 3) createPetals();
  if (currentProject === 4) createWater();
}