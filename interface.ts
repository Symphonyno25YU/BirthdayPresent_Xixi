// Photos go in photos/island-1.jpg through island-6.jpg and photos/reunion.jpg.
function element<T extends HTMLElement>(id: string): T {
  return document.getElementById(id) as T;
}
const page = element('page');
const main = element('main');
const next = element<HTMLButtonElement>('next');
const back = element<HTMLButtonElement>('back');
let current = 1;
let historyPages: number[] = [];
let activity = '';
let wins = '';
let wish = '';
let wishSent = false;
let reportIndex = 0;
let animationDone = false;
let animationTimer = 0;
const reportStats = [['你把我救起','608'],['我把你救起','778'],['我为你还击','532'],['你为我还击','349'],['我把你复活','387'],['你把我复活','385']];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const wishKey = 'xixi-birthday-wish-v1';
try { wish = localStorage.getItem(wishKey) || ''; } catch {}
const number = (s: string) => '<b class="num">' + s + '</b>';
const title = (s: string) => '<h2>' + s + '</h2>';
const para = (s: string) => '<p>' + s + '</p>';
function delayed(lines: string[], start = 0) {
  return lines.map((line,i) => '<div class="reveal" style="--delay:' + (0.5 * (i + start)) + 's">' + line + '</div>').join('');
}
function form(content: string, button = '确定') {
  return '<form id="answer">' + content + '<button class="primary">' + button + '</button><span id="message" class="msg" role="status"></span></form>';
}
function picture(path: string, fallback: string) {
  return '<span>' + fallback + '</span><img hidden data-src="photos/' + path + '.jpg" alt="' + fallback + '">';
}
function tree(withLetter = false) {
  return '<div class="tree" aria-label="圣诞树">' + (withLetter ? '<span class="letter" id="paper"></span><span class="env">✉</span>' : '') + '</div>';
}
function writtenLetter(paragraphs: string[], continued = false) {
  const heading = continued ? '<p class="letter-continued">给21岁的夕夕 · 续</p>' : '<h2 class="letter-heading">给21岁的夕夕</h2>';
  return '<section class="written-letter" aria-label="给21岁的夕夕的信">' + delayed([heading, ...paragraphs]) + '</section>';
}
function content() {
  switch (current) {
    case 1: return '<div class="cover">' + delayed([para('亲爱的奚曦：').replace('<p','<p class="salute"'), '<h1>祝你20岁生日快乐</h1>', '<div class="cake" role="img" aria-label="点着二十岁蜡烛的草莓生日蛋糕"><div class="plate"></div><div class="layer"></div><div class="icing"></div><i class="berry"></i><i class="berry b"></i><span class="candle">20</span><i class="spark">✧</i><i class="spark r">✧</i></div>']) + '</div>';
    case 2: return delayed([para('我们在'), title(number('2019') + '年，' + number('9') + '月' + number('10') + '日认识彼此，'), para('陪伴彼此走过了' + number('2637') + '天。'), para('第一次认识的时候，我们还在一起踢足球！')]);
    case 3: return delayed([title('我们在一起做的最多的事情：'), para('你猜猜会是什么呢？'), para('相信你都不用猜吧哈哈哈哈'), form('<input id="activity" aria-label="我们最常做的事" required placeholder="写下你的答案">')]);
    case 4: return delayed(['玩和平精英','和平精英','吃鸡'].includes(activity.trim()) ? [title('猜对了！那就是打和平精英！'), para('我们在和平精英里：')] : [title('哈哈，其实我觉得我们做过最多的事情是玩和平精英！')]);
    case 5: return delayed([title('在和平精英里'), para('我们2020年8月9日成为了游戏好友：'), para('一共组队了 ' + number('2340') + ' 次，'), para('猜猜我们一共吃鸡了多少次？'), form('<input id="wins" inputmode="decimal" aria-label="吃鸡次数" placeholder="输入次数">')]);
    case 6: return delayed([title('哇塞，这都可以猜对吗？'), para('对！我们吃鸡了' + number('385') + '次！')]);
    case 7: return delayed([title('哈哈，猜的很接近了，'), para('我们吃鸡了' + number('385') + '次！')]);
    case 8: return delayed([title('每一次吃鸡，我们都在海岛不同的地方，'), para('每一个地方都有不同的回忆！'), '<div class="photos">' + [-6,4,-3,7,-5,2].map((r,i) => '<div class="photo" style="--r:'+r+'deg;--delay:'+i*1.4+'s">'+picture('island-'+(i+1),'海岛回忆 '+(i+1))+'</div>').join('')+'</div>']);
    case 9: return delayed([title('海岛战报总结'), para('每点击一次屏幕，揭晓一条我们的默契记录。')]) + '<div id="report-stats" class="stats-stream" aria-live="polite"></div>' + delayed(['<button id="show-report" class="secondary report-prompt">点一下 · 揭晓第一项</button>'], 2);
    case 10: return delayed([title('我们还一次灭队了'+number('83')+'次！'), para('我们就是世界上正数第一有默契的搭子！')]);
    case 11: return delayed([title('距离我们上一次见面，'), para('已经'+number('96')+'天了。'), '<div class="snapshot">'+picture('reunion','我们的合照')+'</div>', para('好怀念我们一起吃烤匠，好怀念我们一起去洗浴中心玩双人成行！')]);
    case 12: return delayed([para('而距离我们相见只剩下'+number('17')+'天了！'), title('你有没有想我呢？'), '<div class="choices"><button class="primary" id="yes">想你了</button><button class="secondary" id="no">还好吧，不想</button></div>', '<p class="msg" id="message" role="status"></p>']);
    case 13: return delayed([title('那我们要一起做什么呢？'), wishSent ? tree(true) : form('<textarea id="wish" required placeholder="把想一起做的事写进信里……" aria-label="想一起做的事"></textarea>','把信挂上圣诞树')]);
    case 14: return delayed([tree(true), title('我们圣诞节见！'), '<p class="finish">Merry Christmas, Xixi</p>', '<a id="share" hidden target="_blank" rel="noopener">把心愿分享给我 ↗</a>']);
    case 15: return '<div class="letter-intro">' + delayed(['<span class="intro-envelope" aria-hidden="true">✉</span>', '<h1>在你21岁生日，<br>我有一些话想对你说</h1>']) + '</div>';
    case 16: return writtenLetter([
      para('过去的一年 我们终于见面了！在我长达三年的苦苦等待和无数次失落后 我终于回国了 过了最有仪式感的一次生日！有你在的生日 真的完全不一样了！好幸福，多希望此刻我也能陪着你过生日！'),
      para('此刻蓦然回首 再去思考我们过去的点点滴滴 其实我想说很多感谢。'),
      para('曾经的我觉得所有人际关系都不重要 因为那时候我六年级在america没有理解我的朋友'),
      para('但是自从我们从足球队到一起和平精英打G港，我觉得我原来有一个同频的朋友是这么开心的事情啊！'),
      para('遇到同频的人本就不易，而且这么多年我们相隔3万里是常态，却依旧感情不淡，有时候我真的觉得友谊是一件奇妙的事情'),
      para('你让我我理解了 原来真正同频的好朋友根本不需要在一起天天出去玩，也可以一直心系彼此，也偶尔陪伴彼此。就算分别，再次见面的时，仿佛熟悉的从未分开过')
    ]);
    case 17: return writtenLetter([
      para('我可能不是一个有仪式感的人，因为我家人过节也是淡淡的 但是因为有你的存在 我突然期待每一次过节 每一次生日 每一次你给我的准备的惊喜 总是记得我随口说过的任何话 我说我喜欢吃辣条 你就真的毫不吝啬的给我买了那么多辣条（我真的吃不完啊喂！！！）'),
      para('还有我说想要娃娃陪我睡觉 你真的就给我买了个公仔！'),
      para('我的确是有些不善言辞 面对盛大的热情和细腻的友情的时候，也许会表现得不知所措，但是我真的想让你知道 有你在我身边一直给我充电 真是一件无比开心的事情啊！'),
      para('也希望我的存在 能让你的生活感到一些不平凡！'),
      para('生命的起伏有你陪伴何其有幸'),
      '<p class="letter-signature">祝你生日快乐<br>龚攀懿</p>'
    ], true);
    default: return '';
  }
}
function allowed() {
  return (current !== 9 || reportIndex === reportStats.length) && ![3,5,12,17].includes(current) && (current !== 13 || (wishSent && animationDone));
}
function advance() {
  if (allowed()) go(current === 6 ? 8 : current + 1);
}
function go(n: number) {
  historyPages.push(current);
  current = n;
  if (current === 9) reportIndex = 0;
  render();
}
function previous() {
  if (historyPages.length) { current = historyPages.pop()!; if (current === 9) reportIndex = 0; render(); }
}
function bindForm(action: () => void) {
  const answer = element<HTMLFormElement>('answer');
  answer.onsubmit = e => {
    e.preventDefault();
    const submitter = (e as SubmitEvent).submitter;
    buttonAction(submitter instanceof HTMLButtonElement ? submitter : answer.querySelector('button'), action);
  };
}
function buttonAction(button: HTMLButtonElement | null, action: () => void) {
  if (!button || button.dataset.animating === 'true') return;
  if (reducedMotion.matches) { action(); return; }
  button.dataset.animating = 'true';
  button.classList.remove('button-pop');
  void button.offsetWidth;
  button.classList.add('button-pop');
  window.setTimeout(() => {
    delete button.dataset.animating;
    action();
  }, 340);
}
function revealReportStat() {
  if (reportIndex >= reportStats.length) return;
  const [label, n] = reportStats[reportIndex];
  const card = document.createElement('p');
  card.className = 'stat-card stat-arrive';
  const text = document.createElement('span');
  text.textContent = label;
  const value = document.createElement('strong');
  value.textContent = n;
  const unit = document.createElement('span');
  unit.className = 'stat-unit';
  unit.textContent = '次';
  card.append(text, value, unit);
  element('report-stats').append(card);
  requestAnimationFrame(updateTouchScrolling);
  reportIndex += 1;
  const prompt = element<HTMLButtonElement>('show-report');
  if (reportIndex === reportStats.length) {
    prompt.textContent = '6 条默契全部揭晓啦';
    prompt.disabled = true;
    prompt.classList.add('complete');
    next.hidden = false;
  } else {
    prompt.textContent = '揭晓下一项（' + reportIndex + ' / ' + reportStats.length + '）';
  }
}
function updateTouchScrolling() {
  main.classList.toggle('is-scrollable', main.scrollHeight > main.clientHeight + 4);
}
function render(focus = true) {
  clearTimeout(animationTimer);
  page.innerHTML = content();
  main.scrollTop = 0;
  main.classList.remove('is-scrollable');
  requestAnimationFrame(updateTouchScrolling);
  element('folio').textContent = String(current).padStart(2,'0') + ' / 17';
  back.hidden = historyPages.length === 0;
  next.hidden = !allowed() && current !== 17;
  next.textContent = current === 1 ? '↑　请向上滑翻页' : current === 17 ? '再看一次 ↺' : '↑　下一页';
  if (focus) page.focus({preventScroll:true});
  for (const img of page.querySelectorAll<HTMLImageElement>('img[data-src]')) {
    img.onload = () => { img.hidden = false; (img.previousElementSibling as HTMLElement).hidden = true; updateTouchScrolling(); };
    if (img.closest('.photos')) {
      const stack = img.closest('.photos')!;
      img.onload = () => {
        img.hidden = false;
        (img.previousElementSibling as HTMLElement).hidden = true;
        img.parentElement!.classList.add('loaded');
        stack.classList.add('has-images');
        updateTouchScrolling();
      };
    }
    img.src = img.dataset.src!;
  }
  if (current === 3) {
    const field = element<HTMLInputElement>('activity'); field.value = activity;
    bindForm(() => { activity = field.value.trim(); if (activity) go(4); else element('message').textContent = '写下你的答案吧。'; });
  }
  if (current === 5) {
    const field = element<HTMLInputElement>('wins'); field.value = wins;
    bindForm(() => {
      wins = field.value.trim().normalize('NFKC');
      if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(wins)) { element('message').textContent = '请输入数字猪妞。。'; return; }
      go(Number(wins) === 385 ? 6 : 7);
    });
  }
  if (current === 12) {
    element<HTMLButtonElement>('no').onclick = () => buttonAction(element<HTMLButtonElement>('no'), () => { element('message').textContent = '不行，你必须得想！'; });
    element<HTMLButtonElement>('yes').onclick = () => buttonAction(element<HTMLButtonElement>('yes'), () => { wishSent = false; animationDone = false; go(13); });
  }
  if (current === 13 && !wishSent) {
    const field = element<HTMLTextAreaElement>('wish'); field.value = wish;
    bindForm(() => {
      wish = field.value.trim();
      if (!wish) { element('message').textContent = '写点什么再寄出吧。'; return; }
      try { localStorage.setItem(wishKey,wish); } catch {}
      wishSent = true; field.blur(); render();
    });
  }
  if (document.getElementById('paper')) element('paper').textContent = wish;
  if (current === 13 && wishSent && !animationDone) {
    animationTimer = window.setTimeout(() => { animationDone = true; next.hidden = false; }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 3000);
  }
  if (current === 14) {
    const match = location.hostname.match(/^([\w-]+)\.github\.io$/i);
    if (match) {
      const segment = location.pathname.split('/')[1];
      const repo = !segment || /\.html$/i.test(segment) ? location.hostname : segment;
      const link = element<HTMLAnchorElement>('share');
      link.href = 'https://github.com/'+match[1]+'/'+repo+'/issues/new?title='+encodeURIComponent('奚曦的圣诞心愿')+'&body='+encodeURIComponent(wish);
      link.hidden = false; link.textContent = '在 GitHub 发布我的心愿 ↗';
    }
  }
}
element('book').addEventListener('click', e => {
  if (current !== 9 || reportIndex >= reportStats.length) return;
  const target = e.target;
  if (!(target instanceof Element) || target.closest('#back, #next')) return;
  const prompt = target.closest('#show-report');
  if (prompt instanceof HTMLButtonElement) buttonAction(prompt, revealReportStat);
  else revealReportStat();
});
next.onclick = () => buttonAction(next, () => {
  if (current === 17) { historyPages = []; current = 1; render(); } else advance();
});
back.onclick = () => buttonAction(back, previous);
document.addEventListener('keydown', e => {
  if ((e.target as HTMLElement).matches('input,textarea,button,a')) return;
  if (['ArrowDown','PageDown','ArrowUp','PageUp'].includes(e.key)) {
    e.preventDefault(); if (['ArrowDown','PageDown'].includes(e.key)) advance(); else previous();
  }
});
const edgeTolerance = 12, swipeDistance = 40;
let startY = 0, startX = 0, lastY = 0, lastX = 0, fromTop = false, fromBottom = false, ignoreTouch = false, touchHandled = false, suppressTouchClick = false, scrollableAtStart = false;
const book = element('book');
book.addEventListener('touchstart', e => {
  const touch = e.touches[0];
  const target = e.target;
  if (!touch) { ignoreTouch = true; return; }
  startY = lastY = touch.clientY; startX = lastX = touch.clientX;
  touchHandled = false;
  ignoreTouch = e.touches.length !== 1 || !(target instanceof Element) || !!target.closest('input,textarea,button,a');
  scrollableAtStart = main.classList.contains('is-scrollable');
  const maxScroll = Math.max(0, main.scrollHeight-main.clientHeight);
  main.scrollTop = Math.max(0, Math.min(main.scrollTop, maxScroll));
  fromTop = main.scrollTop <= edgeTolerance;
  fromBottom = main.scrollHeight-main.clientHeight-main.scrollTop <= edgeTolerance;
}, {passive:true});
book.addEventListener('touchmove', e => {
  const touch = e.touches[0];
  if (ignoreTouch || !touch || e.touches.length !== 1) return;
  lastY = touch.clientY; lastX = touch.clientX;
  const dy = lastY-startY;
  const dx = lastX-startX;
  if (!scrollableAtStart) { e.preventDefault(); return; }
  if (Math.abs(dy) <= Math.abs(dx)) return;
  if ((dy < 0 && fromBottom) || (dy > 0 && fromTop)) e.preventDefault();
}, {passive:false});
function finishTouchSwipe() {
  if (ignoreTouch || touchHandled) return;
  const dy = lastY-startY;
  const dx = lastX-startX;
  if (Math.abs(dy)<swipeDistance || Math.abs(dy)<Math.abs(dx)) return;
  touchHandled = true;
  if (dy<0 && fromBottom) advance();
  else if (dy>0 && fromTop) previous();
  else return;
  suppressTouchClick = true;
  window.setTimeout(() => { suppressTouchClick = false; }, 450);
}
book.addEventListener('touchend', e => {
  const touch = e.changedTouches[0];
  if (touch) { lastY = touch.clientY; lastX = touch.clientX; }
  finishTouchSwipe();
}, {passive:true});
book.addEventListener('touchcancel', finishTouchSwipe, {passive:true});
book.addEventListener('click', e => {
  if (!suppressTouchClick) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  suppressTouchClick = false;
}, true);
render(false);
