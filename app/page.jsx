'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/lib/app';

// Демонстрация на главной: примерное меню в зависимости от бюджета.
const TIERS = [
  [['🥣', 'Овсянка с бананом', 'Завтрак', 70], ['🍲', 'Суп из чечевицы', 'Обед', 95], ['🍝', 'Макароны с овощами', 'Ужин', 110]],
  [['🧀', 'Сырники', 'Завтрак', 120], ['🍚', 'Плов с курицей', 'Обед', 210], ['🍜', 'Лагман', 'Ужин', 230]],
  [['🍳', 'Омлет с сыром', 'Завтрак', 150], ['🥘', 'Бешбармак', 'Обед', 380], ['🐟', 'Рыба с рисом', 'Ужин', 340]],
];
const STEPS = [
  ['Ответь на вопросы', 'Сколько вас, что любите, какой бюджет.'],
  ['Получи меню', 'Неделя без повторов, с учётом аллергий.'],
  ['Купи дешевле', 'Список покупок и карта лучших магазинов.'],
];
const money = (n) => n.toLocaleString('ru-RU').replace(/\u00a0/g, ' ');

export default function Home() {
  const { plan } = useApp();
  const [bud, setBud] = useState(6000);
  const dishes = TIERS[bud < 5000 ? 0 : bud < 8000 ? 1 : 2];
  return (
    <div className="wrap">
      <section className="hero-l">
        <div>
          <span className="tag">Бесплатно</span>
          <h1>Меню на неделю за 2 минуты</h1>
          <p className="lead">Выбери бюджет — Ложка подберёт блюда и покажет, где в Бишкеке купить дешевле.</p>
          <div className="actions">
            <Link className="btn" href="/start">Собрать меню</Link>
            {plan.length > 0 && <Link className="btn sec" href="/plan">Моё меню</Link>}
          </div>
        </div>
        <div className="phone" aria-live="polite">
          <div className="lbl">Бюджет на неделю</div>
          <div className="bigs">{money(bud)} сом</div>
          <input type="range" min="3000" max="12000" step="500" value={bud} onChange={(e) => setBud(+e.target.value)} aria-label="Бюджет на неделю" />
          {dishes.map(([e, n, m, p]) => (
            <div className="dish" key={n}><span className="em">{e}</span><div><b>{n}</b><small>{m}</small></div><span className="pr">{p} сом</span></div>
          ))}
          <span className="okpill">Меню на {money(Math.round((bud * 0.92) / 10) * 10)} сом</span>
        </div>
      </section>

      <h2 className="sec-h">Как это работает</h2>
      <div className="steps">{STEPS.map(([t, d], i) => <div key={t}><i>{i + 1}</i><h3>{t}</h3><p className="mu" style={{ margin: 0 }}>{d}</p></div>)}</div>

      <div className="band"><h2>Хватит думать, что приготовить</h2><Link className="btn" href="/start">Начать бесплатно</Link></div>
    </div>
  );
}
