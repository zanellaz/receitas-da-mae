'use client';
import { useRef } from 'react';

const MAX = 6;

// Foto em tela cheia: pinça ou roda para ampliar, arrastar para mover, toque duplo para alternar.
export default function Foto({ src, largura, altura, alt }) {
  const janela = useRef(null);
  const img = useRef(null);
  const v = useRef({ s: 1, x: 0, y: 0 });
  const dedos = useRef(new Map());
  const toque = useRef({ t: 0, x: 0, y: 0, andou: 0 });

  // Posição relativa ao centro da área da foto.
  const ponto = (e) => {
    const r = img.current.parentElement.getBoundingClientRect();
    return { x: e.clientX - r.left - r.width / 2, y: e.clientY - r.top - r.height / 2 };
  };
  const aplicar = (s, x, y) => {
    const el = img.current, area = el.parentElement;
    s = Math.min(MAX, Math.max(1, s));
    const mx = Math.max(0, (el.offsetWidth * s - area.clientWidth) / 2);
    const my = Math.max(0, (el.offsetHeight * s - area.clientHeight) / 2);
    x = Math.min(mx, Math.max(-mx, x));
    y = Math.min(my, Math.max(-my, y));
    v.current = { s, x, y };
    el.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
  };
  // Amplia mantendo o ponto p parado sob o dedo.
  const ampliar = (s, p = { x: 0, y: 0 }) => {
    const a = v.current, k = Math.min(MAX, Math.max(1, s)) / a.s;
    aplicar(a.s * k, p.x - (p.x - a.x) * k, p.y - (p.y - a.y) * k);
  };

  const abrir = (e) => {
    e.preventDefault();
    dedos.current.clear();
    janela.current.showModal();
    aplicar(1, 0, 0);
  };

  const descer = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dedos.current.set(e.pointerId, ponto(e));
    toque.current.andou = dedos.current.size > 1 ? Infinity : 0;
  };
  const mover = (e) => {
    const antes = dedos.current.get(e.pointerId);
    if (!antes) return;
    const agora = ponto(e);
    const outro = [...dedos.current].find(([id]) => id !== e.pointerId)?.[1];
    dedos.current.set(e.pointerId, agora);
    toque.current.andou += Math.hypot(agora.x - antes.x, agora.y - antes.y);
    const { s, x, y } = v.current;
    if (!outro) return aplicar(s, x + agora.x - antes.x, y + agora.y - antes.y);
    const d0 = Math.hypot(antes.x - outro.x, antes.y - outro.y);
    const d1 = Math.hypot(agora.x - outro.x, agora.y - outro.y);
    ampliar(s * (d1 / (d0 || 1)), { x: (antes.x + outro.x) / 2, y: (antes.y + outro.y) / 2 });
    aplicar(v.current.s, v.current.x + (agora.x - antes.x) / 2, v.current.y + (agora.y - antes.y) / 2);
  };
  const subir = (e) => {
    if (!dedos.current.delete(e.pointerId) || dedos.current.size || toque.current.andou > 10) return;
    const p = ponto(e), u = toque.current;
    if (e.timeStamp - u.t < 300 && Math.hypot(p.x - u.x, p.y - u.y) < 40) {
      ampliar(v.current.s > 1 ? 1 : 3, p);
      u.t = 0;
    } else Object.assign(u, { t: e.timeStamp, x: p.x, y: p.y });
  };

  return (
    <figure className="original">
      <a href={src} onClick={abrir} aria-label="Ampliar a foto">
        <img src={src} width={largura} height={altura} loading="lazy" alt={alt} />
      </a>
      <dialog ref={janela} className="visor" aria-label={alt}>
        <div className="area" onPointerDown={descer} onPointerMove={mover} onPointerUp={subir}
          onPointerCancel={(e) => dedos.current.delete(e.pointerId)}
          onWheel={(e) => ampliar(v.current.s * Math.exp(-e.deltaY / 400), ponto(e))}>
          <img ref={img} src={src} width={largura} height={altura} alt={alt} draggable="false" />
        </div>
        <div className="controles">
          <button type="button" onClick={() => ampliar(v.current.s / 1.5)} aria-label="Diminuir">−</button>
          <button type="button" onClick={() => ampliar(v.current.s * 1.5)} aria-label="Ampliar">+</button>
          <button type="button" onClick={() => janela.current.close()}>Fechar</button>
        </div>
      </dialog>
    </figure>
  );
}
