// Heera's Nose Notebook: airflow diagram, nose-number cards, and the closing answer.

(function () {
  // ---------- Airflow diagram ----------
  const canvas = document.getElementById('airflow');
  const btn = document.getElementById('mode');
  const out = document.getElementById('air-out');
  if (canvas && btn) {
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    let sniffing = false;
    const dots = [];
    for (let i = 0; i < 40; i++) dots.push({ t: Math.random(), lane: Math.random() });

    btn.addEventListener('click', function () {
      sniffing = !sniffing;
      btn.textContent = sniffing ? 'Switch to breathing' : 'Switch to sniffing';
      out.textContent = sniffing
        ? 'Sniffing: a fold splits the air. Part goes to the smell chamber and lingers there, part heads to the lungs. A dog can sniff about 5 to 10 times a second.'
        : 'Breathing: air takes the straight road to the lungs. Not much time spent near the smell cells.';
    });
    out.textContent = 'Breathing: air takes the straight road to the lungs. Not much time spent near the smell cells.';

    function frame() {
      ctx.clearRect(0, 0, W, H);

      // nostril on left, nasal passage, chamber (top-right), lungs path (bottom-right)
      ctx.strokeStyle = '#6a4d36';
      ctx.lineWidth = 3;
      ctx.fillStyle = '#2e231b';
      // main passage
      ctx.beginPath();
      ctx.moveTo(10, 70); ctx.lineTo(220, 70); ctx.lineTo(220, 130); ctx.lineTo(10, 130); ctx.closePath();
      ctx.fill(); ctx.stroke();
      // lung path
      ctx.beginPath();
      ctx.moveTo(220, 100); ctx.lineTo(500, 140); ctx.lineTo(500, 180); ctx.lineTo(220, 130); ctx.closePath();
      ctx.fill(); ctx.stroke();
      // smell chamber
      ctx.beginPath();
      ctx.moveTo(220, 70); ctx.lineTo(400, 20); ctx.lineTo(500, 30); ctx.lineTo(500, 100); ctx.lineTo(400, 100); ctx.lineTo(220, 100); ctx.closePath();
      ctx.fillStyle = sniffing ? '#4a3a22' : '#2e231b';
      ctx.fill(); ctx.stroke();

      ctx.fillStyle = '#c98f55';
      ctx.font = '13px Georgia';
      ctx.fillText('nostril', 14, 62);
      ctx.fillText('smell chamber', 360, 18);
      ctx.fillText('to lungs', 430, 196);

      dots.forEach(function (d) {
        d.t += sniffing ? 0.014 : 0.01;
        if (d.t > 1) { d.t = 0; d.lane = Math.random(); }
        let x, y;
        const toChamber = sniffing && d.lane < 0.55;
        if (d.t < 0.4) {
          x = 10 + (d.t / 0.4) * 210;
          y = 80 + d.lane * 40;
        } else if (toChamber) {
          const u = (d.t - 0.4) / 0.6;
          // swirl in the chamber
          x = 220 + u * 220 + Math.sin(u * 18 + d.lane * 6) * 8;
          y = 85 - u * 25 + Math.cos(u * 14 + d.lane * 9) * 12;
        } else {
          const u = (d.t - 0.4) / 0.6;
          x = 220 + u * 280;
          y = 115 + u * 40 + (d.lane - 0.5) * 20;
        }
        ctx.fillStyle = toChamber ? '#ffcf8a' : '#9ab8c8';
        ctx.beginPath();
        ctx.arc(x, y, 2.6, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // ---------- Nose numbers ----------
  const FACTS = {
    '300 million': 'A dog has roughly 300 million smell receptors in its nose. A person has about 6 million. More receptors means more kinds of scent caught, and fainter ones too.',
    '40x': 'The part of a dog\'s brain that handles smell is, proportionally, around 40 times bigger than ours. Heera\'s brain files scents first and everything else later.',
    'Two nostrils': 'Dogs smell in stereo. Each nostril can sample separately, so a dog can tell which side a smell is stronger on, like having two ears for scent.',
    'Jacobson': 'Above the roof of the mouth, dogs have a vomeronasal (Jacobson\'s) organ, tuned to chemical signals such as pheromones. It is why dogs sometimes seem to chatter their teeth over a really interesting spot.',
    'Wet nose': 'A damp nose catches scent molecules, which dissolve in the thin film of moisture. Dogs also lick their noses to taste what they collected.',
    'Parts per trillion': 'Trained dogs can detect some scents at a few parts per trillion. That is like noticing one teaspoon of something in twenty Olympic swimming pools.'
  };
  const factsEl = document.getElementById('facts');
  const bodyEl = document.getElementById('fact-body');
  if (factsEl && bodyEl) {
    Object.keys(FACTS).forEach(function (k) {
      const b = document.createElement('button');
      b.className = 'card';
      b.textContent = k;
      b.addEventListener('click', function () {
        document.querySelectorAll('#facts .card').forEach(function (c) { c.classList.remove('active'); });
        b.classList.add('active');
        bodyEl.textContent = FACTS[k];
      });
      factsEl.appendChild(b);
    });
  }

  // ---------- Closing answer ----------
  const ans = document.getElementById('ans');
  const ansOut = document.getElementById('ans-out');
  const REPLIES = [
    'A room is a story with a timeline. Who walked in an hour ago, what was cooked yesterday.',
    'Smell goes around corners and through the dark. Eyes are the late sense.',
    'Humans see a picture. Heera reads a newspaper, sniffed daily, with extra bits about the neighbours.',
    'Nobody knows exactly. That is the interesting part. Heera sniffs it anyway.'
  ];
  let n = 0;
  if (ans) {
    ans.addEventListener('click', function () {
      ansOut.textContent = REPLIES[n % REPLIES.length];
      n++;
    });
  }
})();
