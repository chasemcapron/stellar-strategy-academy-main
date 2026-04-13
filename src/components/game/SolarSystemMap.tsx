import { useEffect, useRef } from 'react';
import { Planet } from '@/data/gameData';

interface SolarSystemMapProps {
  planets: Planet[];
  selectedPlanet: string | null;
  onSelectPlanet: (id: string) => void;
  turn: number;
}

export default function SolarSystemMap({ planets, selectedPlanet, onSelectPlanet, turn }: SolarSystemMapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const time = turn * 0.3;

    // Background
    ctx.fillStyle = '#050a14';
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Stars
    for (let i = 0; i < 120; i++) {
      const x = (Math.sin(i * 127.1 + i * 311.7) * 0.5 + 0.5) * rect.width;
      const y = (Math.sin(i * 269.5 + i * 183.3) * 0.5 + 0.5) * rect.height;
      const brightness = 0.3 + Math.sin(time + i) * 0.2;
      ctx.fillStyle = `rgba(200,220,255,${brightness})`;
      ctx.fillRect(x, y, 1.5, 1.5);
    }

    // Sun
    const sunGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 25);
    sunGrad.addColorStop(0, '#fff7e0');
    sunGrad.addColorStop(0.5, '#ffcc00');
    sunGrad.addColorStop(1, 'rgba(255,180,0,0)');
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, 25, 0, Math.PI * 2);
    ctx.fill();

    // Scale factor for orbits
    const maxDist = Math.max(...planets.map(p => p.distance));
    const scale = (Math.min(rect.width, rect.height) / 2 - 40) / maxDist;

    planets.forEach(planet => {
      const orbitRadius = planet.distance * scale;
      
      // Orbit ring
      ctx.strokeStyle = 'rgba(100,140,200,0.15)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, orbitRadius, 0, Math.PI * 2);
      ctx.stroke();

      // Planet position
      const angle = time / (planet.orbitSpeed * 0.5);
      const px = cx + Math.cos(angle) * orbitRadius;
      const py = cy + Math.sin(angle) * orbitRadius;

      // Glow for selected/explored
      if (selectedPlanet === planet.id) {
        const glowGrad = ctx.createRadialGradient(px, py, 0, px, py, planet.size + 10);
        glowGrad.addColorStop(0, 'rgba(0,230,255,0.3)');
        glowGrad.addColorStop(1, 'rgba(0,230,255,0)');
        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.arc(px, py, planet.size + 10, 0, Math.PI * 2);
        ctx.fill();
      }

      // Planet body
      const pGrad = ctx.createRadialGradient(px - planet.size * 0.3, py - planet.size * 0.3, 0, px, py, planet.size);
      pGrad.addColorStop(0, lightenColor(planet.color, 40));
      pGrad.addColorStop(1, planet.color);
      ctx.fillStyle = pGrad;
      ctx.beginPath();
      ctx.arc(px, py, planet.size, 0, Math.PI * 2);
      ctx.fill();

      // Outpost indicator
      if (planet.outpost) {
        ctx.strokeStyle = '#00e6ff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(px, py, planet.size + 4, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Planet name
      ctx.fillStyle = selectedPlanet === planet.id ? '#00e6ff' : 'rgba(200,220,255,0.7)';
      ctx.font = '11px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(planet.name, px, py + planet.size + 14);
    });
  }, [planets, selectedPlanet, turn]);

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const maxDist = Math.max(...planets.map(p => p.distance));
    const scale = (Math.min(rect.width, rect.height) / 2 - 40) / maxDist;
    const time = (planets[0] ? 0.3 : 0) * (/* turn */ 0);

    // Find clicked planet
    const turnTime = 0.3 * (window as any).__gameTurn || 0;
    for (const planet of planets) {
      const orbitRadius = planet.distance * scale;
      const angle = (turnTime || 0.3) / (planet.orbitSpeed * 0.5);
      const px = cx + Math.cos(angle) * orbitRadius;
      const py = cy + Math.sin(angle) * orbitRadius;
      const dist = Math.sqrt((x - px) ** 2 + (y - py) ** 2);
      if (dist < planet.size + 8) {
        onSelectPlanet(planet.id);
        return;
      }
    }
  };

  // Store turn for click handler
  useEffect(() => {
    (window as any).__gameTurn = turn;
  }, [turn]);

  return (
    <canvas
      ref={canvasRef}
      className="h-full w-full cursor-pointer rounded-lg"
      onClick={handleClick}
      style={{ minHeight: 400 }}
    />
  );
}

function lightenColor(hex: string, amount: number): string {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, (num >> 16) + amount);
  const g = Math.min(255, ((num >> 8) & 0x00FF) + amount);
  const b = Math.min(255, (num & 0x0000FF) + amount);
  return `rgb(${r},${g},${b})`;
}
