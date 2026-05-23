const NUM_SECTORS = 18;

// Цвета пастельные и контрастные (повторяем если секторов больше).
const colors = [
  "#FF9AA2","#FFB7B2","#FFDAC1","#B5EAD7","#C7CEEA",
  "#E2F0CB","#FF968A","#FFD8B1","#D6CDEA","#B5B2FF",
  "#A2C7E5","#FFD8BE","#F9C6D0","#97DCB5",
  "#FFC5D9","#B7B2FF","#D7C7EA","#EBC7FF"
];

// Отрисовка колеса
const canvas = document.getElementById('wheel');
const ctx = canvas.getContext('2d');
function fitWheelCanvas() {
  let parentWidth = canvas.parentElement.offsetWidth;
  let size = Math.min(parentWidth, window.innerWidth * 0.98, 420);
  canvas.width = canvas.height = size;
}
fitWheelCanvas();

let segAngle = (2 * Math.PI) / NUM_SECTORS;
let wheelRadius = canvas.width / 2;

function drawWheel(angle = 0) {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  wheelRadius = canvas.width / 2;
  ctx.save();
  for(let i=0;i<NUM_SECTORS;i++) {
    // Сектор
    ctx.beginPath();
    ctx.moveTo(wheelRadius,wheelRadius);
    ctx.arc(wheelRadius,wheelRadius,wheelRadius-2,angle+i*segAngle,angle+(i+1)*segAngle);
    ctx.closePath();
    ctx.fillStyle = colors[i%colors.length];
    ctx.fill();

    // Граница
    ctx.save();
    ctx.lineWidth = 2.3;
    ctx.strokeStyle = "#fff";
    ctx.beginPath();
    ctx.arc(wheelRadius, wheelRadius, wheelRadius-2, angle + i*segAngle, angle + (i+1)*segAngle);
    ctx.stroke();
    ctx.restore();

    // Номер (центр сектора)
    let sectorAngle = angle + (i+0.5)*segAngle;
    let tx = wheelRadius + Math.cos(sectorAngle) * (wheelRadius*0.7);
    let ty = wheelRadius + Math.sin(sectorAngle) * (wheelRadius*0.7);

    let fontSize = canvas.width/10; // всегда крупно
    ctx.font = `bold ${fontSize}px Segoe UI,sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.save();
      ctx.translate(tx,ty);
      ctx.rotate(sectorAngle + Math.PI/2);
      ctx.shadowColor = "#fff";
      ctx.shadowBlur = 6;
      ctx.fillStyle = "#6121b6";
      ctx.fillText((i+1).toString(), 0, 0);
    ctx.restore();
  }
  ctx.restore();
}

// ====== FIREWORKS =================================================
function fireworkColors() {
  // создает красивую палитру
  return [
    "#FFD700","#FF007F","#22e7f0","#53ff1a","#fa45fa",
    "#ff843a","#83f52c","#2c8fff","#a26cff","#ffffff",
    "#c21aff","#0EFFEF","#FFA141","#DBFF00"
  ];
}

function playModalFireworks() {
  const fw = document.getElementById('modal-fireworks');
  const ctx = fw.getContext('2d');
  fw.width = fw.clientWidth; fw.height = fw.clientHeight;
  ctx.clearRect(0,0,fw.width,fw.height);
  let FX = fireworkColors();
  let bursts = [];
  for (let n=0;n<4+Math.random()*3;n++) {
    let x = Math.random() * fw.width * 0.96 + fw.width*0.02;
    let y = Math.random() * fw.height * 0.88 + fw.height*0.06;
    let parts = 17 + Math.floor(Math.random()*7);
    bursts.push({
      x, y,
      p: Array.from({length: parts}).map((_,i) => ({
        angle:(2*Math.PI*i/parts)+Math.random()*0.1,
        radius:0,
        maxRadius: fw.height*0.24 + Math.random()*fw.height*0.25,
        size: 4+Math.random()*2.5,
        color: FX[Math.floor(Math.random()*FX.length)],
        alpha: 1
      }))
    });
  }
  let start;
  function animate(time) {
    if (!start) start = time;
    let t = (time - start) / 1000;
    ctx.clearRect(0,0,fw.width,fw.height);
    for (const b of bursts) {
      for (const p of b.p) {
        let growT = Math.min(t*1.22,1);
        let fadeT = Math.max(0,(t-0.36)/0.47);
        let r = p.maxRadius * ((--growT)*growT*growT+1); // cubic out
        p.alpha = 1 - fadeT;
        const px = b.x + Math.cos(p.angle) * r;
        const py = b.y + Math.sin(p.angle) * r;
        ctx.globalAlpha = Math.max(p.alpha*0.75,0);
        ctx.beginPath();
        ctx.arc(px,py,p.size,0,2*Math.PI,false);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    if (t<1.22) requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
}
const substances = [
  {name:'Каннабис (марихуана)',type:'Галлюциноген',mainEffect:'Расслабление, эйфория, усиление восприятия',duration:'2-4 часа',addictionRisk:'Низкий',healthRisk:'Проблемы с памятью, психозы, апатия',overdoseRisk:'Очень низкий',legal:'Запрещено',startAge:'14-18 лет',notes:'Наиболее употребляемое наркотическое вещество.'},
  {name:'Кокаин',type:'Стимулятор',mainEffect:'Эйфория, энергия, возбуждение',duration:'15-60 минут',addictionRisk:'Высокий',healthRisk:'Сосудистые расстройства, инфаркт, психозы',overdoseRisk:'Высокий',legal:'Запрещено',startAge:'18-25 лет',notes:'Быстро вызывающая зависимость, высокая смертность при передозировке.'},
  {name:'Героин',type:'Опиоид',mainEffect:'Эйфория, расслабление',duration:'3-6 часов',addictionRisk:'Очень высокий',healthRisk:'Сепсис, ВИЧ, гепатиты',overdoseRisk:'Очень высокий',legal:'Запрещено',startAge:'18-25 лет',notes:'Один из самых смертельно опасных наркотиков. Высокий риск смерти.'},
  {name:'Амфетамин',type:'Стимулятор',mainEffect:'Повышение энергии, эйфория',duration:'4-12 часов',addictionRisk:'Высокий',healthRisk:'Истощение, проблемы с психикой',overdoseRisk:'Высокий',legal:'Запрещено',startAge:'15-25 лет',notes:'Часто используются для бодрствования и активности.'},
  {name:'Метамфетамин',type:'Стимулятор',mainEffect:'Сильный прилив энергии, эйфория',duration:'8-24 часа',addictionRisk:'Очень высокий',healthRisk:'Поражение мозга, сердечно-сосудистые проблемы',overdoseRisk:'Очень высокий',legal:'Запрещено',startAge:'16-20 лет',notes:'Сильно разрушает организм и психику.'},
  {name:'MDMA (Экстази)',type:'Эмпатоген и стимулятор',mainEffect:'Эйфория, усиление чувств, эмоциональный подъем',duration:'3-6 часов',addictionRisk:'Средний',healthRisk:'Обезвоживание, гипертермия, нарушения сна',overdoseRisk:'Средний',legal:'Запрещено',startAge:'16-20 лет',notes:'Популярен на вечеринках, зачастую подделывается.'},
  {name:'LSD',type:'Галлюциноген',mainEffect:'Изменение восприятия, галлюцинации',duration:'8-12 часов',addictionRisk:'Низкий-средний',healthRisk:'Психозы, деперсонализация',overdoseRisk:'Низкий',legal:'Запрещено',startAge:'18-25 лет',notes:'Продолжительный эффект, непредсказуемые последствия.'},
  {name:'Опиоиды (оксикодон, гидрокодон)',type:'Опиоид',mainEffect:'Эйфория, облегчение боли',duration:'4-6 часов',addictionRisk:'Высокий',healthRisk:'Запоры, угнетение дыхания',overdoseRisk:'Высокий',legal:'Запрещено',startAge:'16-20 лет',notes:'Опасный риск передозировки и смерти.'},
  {name:'Фентанил',type:'Опиоид',mainEffect:'Эйфория, сильная обезболка',duration:'1-3 часа',addictionRisk:'Очень высокий',healthRisk:'Угнетение дыхания, смерть',overdoseRisk:'Очень высокий',legal:'Запрещено',startAge:'18-25 лет',notes:'Превышение дозировки часто приводит к смерти.'},
  {name:'Мефедрон (Меф)',type:'Стимулятор',mainEffect:'Эйфория, энергия, повышение настроения',duration:'2-6 часов',addictionRisk:'Высокий',healthRisk:'Тревога, депрессия, проблемы с сердцем',overdoseRisk:'Высокий',legal:'Запрещено',startAge:'16-20 лет',notes:'Популярен среди молодежи, вызывает быстрое привыкание.'},
  {name:'Алкоголь',type:'Депрессант',mainEffect:'Расслабление, эйфория',duration:'2-6 часов',addictionRisk:'Высокий',healthRisk:'Печёночная недостаточность, цирроз, ХОБЛ',overdoseRisk:'Высокий',legal:'Разрешён',startAge:'14-18 лет',notes:'Потребление алкоголя — главный фактор преждевременной смерти.'},
  {name:'Табак (сигареты)',type:'Стимулятор',mainEffect:'Рассеянность, кратковременная эйфория',duration:'Кратковременное (15-30 минут)',addictionRisk:'Высокий',healthRisk:'Болезни сосудов, рак лёгких, ХОБЛ',overdoseRisk:'Высокий',legal:'Разрешён',startAge:'14-18 лет',notes:'Одна из самых распространённых форм наркозависимости.'},
  {name:'GHB/GBL',type:'Депрессант',mainEffect:'Расслабление, эйфория, амнезия',duration:'2-4 часа',addictionRisk:'Высокий',healthRisk:'Рвота, судороги, потеря сознания, смерть',overdoseRisk:'Высокий',legal:'Запрещено',startAge:'18-25 лет',notes:'Используется для \"группа изнасилования\", легко передозировать.'},
  {name:'Трамадол',type:'Опиоидный анальгетик',mainEffect:'Эйфория, обезболивание, расслабление',duration:'4-6 часов',addictionRisk:'Высокий',healthRisk:'Угнетение дыхания, судороги, потеря сознания',overdoseRisk:'Высокий',legal:'Рецептурный. Входит в список ПКУ',startAge:'—',notes:'Препарат официально контролируется, злоупотребление опасно.'},
  {name:'Прегабалин',type:'Противоэпилептическое средство',mainEffect:'Снятие тревоги, расслабление, эйфория',duration:'3-6 часов',addictionRisk:'Высокий',healthRisk:'Сильное угнетение ЦНС',overdoseRisk:'Высокий',legal:'Рецептурный. Входит в список ПКУ',startAge:'—',notes:'Усиление действия с алкоголем и опиоидами опасно.'},
  {name:'Фенибут',type:'Ноотроп/анксилолитик',mainEffect:'Успокоение, улучшение настроения',duration:'3-6 часов',addictionRisk:'Средний—высокий',healthRisk:'Тяжёлое угнетение ЦНС, потеря сознания',overdoseRisk:'Средний—высокий',legal:'Рецептурный, не входит в список ПКУ',startAge:'—',notes:'Резкое прекращение — синдром отмены.'},
  {name:'Клоназепам',type:'Бензодиазепиновый транквилизатор',mainEffect:'Эйфория, сильное расслабление, снотворный эффект',duration:'6-12 часов',addictionRisk:'Очень высокий',healthRisk:'Остановка дыхания, кома, смерть',overdoseRisk:'Очень высокий',legal:'Рецептурный, входит в список ПКУ',startAge:'—',notes:'Особенно опасен в комбинации с алкоголем и опиоидами.'},
  {name:'Циклодол (Амитриптилин)',type:'Трициклический антидепрессант',mainEffect:'Изменение настроения, эйфория, психоделикоподобные эффекты',duration:'8-24 часа',addictionRisk:'Средний—высокий',healthRisk:'Аритмия, кома, судороги, смерть',overdoseRisk:'Средний—высокий',legal:'Рецептурный',startAge:'—',notes:'Риск смерти при передозировке.'}
];
// ======= SPIN/WIN LOGIC =============================================

let currentAngle = 0;
let isSpinning = false;
let animationFrame;

function spinWheel() {
  if(isSpinning) return;
  isSpinning = true;
  document.getElementById('spinBtn').disabled = true;

  const spins = Math.floor(Math.random() * 3) + 5;
  const targetSeg = Math.floor(Math.random() * NUM_SECTORS);
  const finalAngle = (2 * Math.PI * spins) + (2 * Math.PI * (NUM_SECTORS - targetSeg) / NUM_SECTORS);
  const duration = 2700 + Math.random() * 800;
  const start = performance.now();
  let lastAngle = currentAngle;

  function ease(t) {
    return 1 - Math.pow(1-t,2.8);
  }

  function animate(time) {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = ease(progress);
    const angle = lastAngle + (finalAngle - lastAngle) * eased;
    drawWheel(angle);

    if(progress < 1) {
      animationFrame = requestAnimationFrame(animate);
    } else {
      currentAngle = angle % (2*Math.PI);
      isSpinning = false;
      document.getElementById('spinBtn').disabled = false;

      const landed = getLandedSector(currentAngle);
      showWinModal(landed+1);
    }
  }
  animationFrame = requestAnimationFrame(animate);
}

function getLandedSector(angle) {
  let norm = (2*Math.PI - (angle % (2*Math.PI)) + segAngle/2) % (2*Math.PI);
  return Math.floor(norm/segAngle) % NUM_SECTORS;
}

// ===== МОДАЛЬНОЕ ОКНО выигрыш =====

function showWinModal(sectorNum) {
  const s = substances[sectorNum - 1];
  const modal = document.getElementById('modal');
  const modalText = document.getElementById('modal-text');
  modalText.innerHTML =
  `<div class="substance-modal-content">
    <div class="substance-name">${sectorNum}. ${s.name}</div>
    <div class="substance-type">${s.type}</div>
    <div class="substance-facts">
      <div class="substance-fact"><b>Основное действие:</b> <span>${s.mainEffect}</span></div>
      <div class="substance-fact"><b>Продолжительность:</b> <span>${s.duration}</span></div>
      <div class="substance-fact"><b>Риск зависимости:</b> <span>${s.addictionRisk}</span></div>
      <div class="substance-fact"><b>Вред здоровью:</b> <span>${s.healthRisk}</span></div>
      <div class="substance-fact"><b>Риск передозировки:</b> <span>${s.overdoseRisk}</span></div>
      <div class="substance-fact"><b>Юридический статус:</b> <span>${s.legal}</span></div>
      <div class="substance-fact"><b>Возраст начала:</b> <span>${s.startAge}</span></div>
    </div>
    <div class="substance-notes">${s.notes}</div>
  </div>`;
  modal.classList.add('active');
  if(typeof playModalFireworks === 'function') playModalFireworks();
}

function closeModal() {
  document.getElementById('modal').classList.remove('active');
  // Чистим салюты
  const fw = document.getElementById('modal-fireworks');
  fw.getContext('2d').clearRect(0,0,fw.width,fw.height);
}

// ====== EVENTS + ADAPT =========
document.getElementById('spinBtn').addEventListener('click', spinWheel);
document.getElementById('closeModal').addEventListener('click', closeModal);

function fitAllCanvas() {
  fitWheelCanvas();
  drawWheel(currentAngle);
  // fireworks модального окна
  const fw = document.getElementById('modal-fireworks');
  fw.width = fw.clientWidth;
  fw.height = fw.clientHeight;
  fw.getContext('2d').clearRect(0,0,fw.width,fw.height);
}
window.addEventListener('resize', fitAllCanvas);
drawWheel(currentAngle);

// Для первоначальной установки размеров модалки fireworks
function fitModalFwInit() {
  const fw = document.getElementById('modal-fireworks');
  fw.width = fw.clientWidth;
  fw.height = fw.clientHeight;
}
setTimeout(fitModalFwInit,150);

// Clean up animation on reload/navigation
window.addEventListener('beforeunload', () => animationFrame && cancelAnimationFrame(animationFrame));