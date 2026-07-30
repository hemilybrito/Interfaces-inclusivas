const canvas = document.getElementById('cyberCanvas');
const ctx = canvas.getContext('2d');

const centerX = canvas.width / 2;
const centerY = canvas.height / 2;
const shieldRadius = 90;

let particles = [];
let shieldAngle = 0;

// Classe para representar as ameaças (partículas)
class ThreatParticle {
  constructor() {
    this.reset();
  }

  reset() {
    // Nasce fora da tela em ângulos aleatórios
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.max(canvas.width, canvas.height);
    this.x = centerX + Math.cos(angle) * distance;
    this.y = centerY + Math.sin(angle) * distance;
    this.speed = 1.5 + Math.random() * 2;
    this.size = 3 + Math.random() * 3;
    this.blocked = false;
  }

  update() {
    // Calcula a direção em direção ao centro (dados)
    const dx = centerX - this.x;
    const dy = centerY - this.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    // Se colidir com o escudo
    if (distance <= shieldRadius + 5 && !this.blocked) {
      this.blocked = true;
      // Efeito de repulsão
      this.speed = -this.speed * 1.5;
    }

    // Move a partícula
    this.x += (dx / distance) * this.speed;
    this.y += (dy / distance) * this.speed;

    // Reseta se sair da tela ou for destruída
    if (distance > canvas.width || (this.blocked && distance > shieldRadius + 50)) {
      this.reset();
    }
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.blocked ? '#ff9900' : '#ff3366'; // Muda de cor ao ser bloqueada
    ctx.shadowColor = this.blocked ? '#ff9900' : '#ff3366';
    ctx.shadowBlur = 10;
    ctx.fill();
    ctx.closePath();
  }
}

// Cria um grupo de ameaças
for (let i = 0; i < 30; i++) {
  particles.push(new ThreatParticle());
}

// Desenha o núcleo (Dados protegidos)
function drawCore() {
  ctx.beginPath();
  ctx.arc(centerX, centerY, 25, 0, Math.PI * 2);
  ctx.fillStyle = '#00e5ff';
  ctx.shadowColor = '#00e5ff';
  ctx.shadowBlur = 20;
  ctx.fill();
  ctx.closePath();

  // Ícone simples de cadeado no centro
  ctx.fillStyle = '#050811';
  ctx.shadowBlur = 0;
  ctx.fillRect(centerX - 6, centerY - 2, 12, 10);
  ctx.beginPath();
  ctx.arc(centerX, centerY - 3, 5, Math.PI, 0);
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#050811';
  ctx.stroke();
}

// Desenha o Escudo Digital Protetor
function drawShield() {
  shieldAngle += 0.02;

  // Círculo principal do escudo
  ctx.beginPath();
  ctx.arc(centerX, centerY, shieldRadius, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(0, 229, 255, 0.4)';
  ctx.lineWidth = 3;
  ctx.shadowColor = '#00e5ff';
  ctx.shadowBlur = 15;
  ctx.stroke();

  // Anel rotatório de escaneamento
  ctx.beginPath();
  ctx.arc(centerX, centerY, shieldRadius + 8, shieldAngle, shieldAngle + Math.PI / 2);
  ctx.strokeStyle = '#00ff88';
  ctx.lineWidth = 4;
  ctx.shadowColor = '#00ff88';
  ctx.shadowBlur = 10;
  ctx.stroke();
}

// Loop principal de animação
function animate() {
  // Limpa a tela mantendo um pequeno rastro (efeito de movimento)
  ctx.fillStyle = 'rgba(5, 8, 17, 0.3)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  drawCore();
  drawShield();

  // Atualiza e desenha todas as partículas de ameaça
  particles.forEach(particle => {
    particle.update();
    particle.draw();
  });

  requestAnimationFrame(animate);
}

// Inicia a animação
animate();