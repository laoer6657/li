// 妈妈生日祝福网页 - 主交互脚本

// ===== 配置与状态 =====
const CONFIG = {
  defaultSettings: {
    title: '妈妈，生日快乐！',
    name: '亲爱的妈妈',
    age: 50,
    date: '',
    message: '亲爱的妈妈，今天是您的生日，我想对您说：谢谢您这些年的辛勤付出和无私的爱。您是世界上最伟大的妈妈，愿您永远健康快乐，幸福平安！我爱您！',
    from: '爱您的孩子',
    photos: [null, null, null, null]
  },
  heartCount: window.innerWidth < 768 ? 15 : 30,
  balloonCount: window.innerWidth < 768 ? 4 : 8,
  typewriterSpeed: 100
};

let state = {
  settings: { ...CONFIG.defaultSettings },
  currentPhotoIndex: 0,
  isMusicPlaying: false,
  isTyping: false,
  isFirstLoad: true,
  flippedCards: new Set()
};

// ===== 初始化 =====
document.addEventListener('DOMContentLoaded', init);

/**
 * 页面初始化入口函数
 */
function init() {
  loadSettings();
  initHeartCanvas();
  initBalloons();
  initPhotoCarousel();
  initWishCards();
  initMusicPlayer();
  initSettingsPanel();
  initPhotoModal();
  initScrollReveal();
  updateDateDisplay();
}

// ===== 爱心飘落 Canvas 效果 =====
/**
 * 初始化爱心飘落Canvas动画
 */
function initHeartCanvas() {
  const canvas = document.getElementById('heartCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let hearts = [];
  let animationId;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createHeart() {
    return {
      x: Math.random() * canvas.width,
      y: -30,
      size: Math.random() * 15 + 10,
      speed: Math.random() * 1.5 + 0.8,
      opacity: Math.random() * 0.5 + 0.3,
      sway: Math.random() * 2 - 1,
      swaySpeed: Math.random() * 0.02 + 0.01,
      swayOffset: Math.random() * Math.PI * 2,
      rotation: Math.random() * 30 - 15
    };
  }

  function drawHeart(x, y, size, opacity, rotation) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.globalAlpha = opacity;
    ctx.fillStyle = '#ff6b9d';
    ctx.beginPath();
    const topCurveHeight = size * 0.3;
    ctx.moveTo(0, size * 0.4);
    ctx.bezierCurveTo(
      -size * 0.5, -topCurveHeight,
      -size, size * 0.2,
      0, size
    );
    ctx.bezierCurveTo(
      size, size * 0.2,
      size * 0.5, -topCurveHeight,
      0, size * 0.4
    );
    ctx.fill();
    ctx.restore();
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (hearts.length < CONFIG.heartCount && Math.random() < 0.05) {
      hearts.push(createHeart());
    }

    for (let i = hearts.length - 1; i >= 0; i--) {
      const h = hearts[i];
      h.y += h.speed;
      h.swayOffset += h.swaySpeed;
      h.x += Math.sin(h.swayOffset) * h.sway;

      if (h.y > canvas.height + 30) {
        hearts.splice(i, 1);
      } else {
        drawHeart(h.x, h.y, h.size, h.opacity, h.rotation);
      }
    }

    animationId = requestAnimationFrame(animate);
  }

  resize();
  window.addEventListener('resize', resize);
  animate();
}

// ===== 气球飘动效果 =====
/**
 * 初始化背景飘动气球
 */
function initBalloons() {
  const container = document.getElementById('balloonsContainer');
  if (!container) return;

  const balloonColors = ['pink', 'gold', 'blue'];

  for (let i = 0; i < CONFIG.balloonCount; i++) {
    const balloon = document.createElement('img');
    const color = balloonColors[Math.floor(Math.random() * balloonColors.length)];
    balloon.src = `assets/images/balloon-${color}.svg`;
    balloon.alt = '气球';
    balloon.className = 'balloon';
    balloon.style.left = Math.random() * 95 + '%';
    balloon.style.animationDuration = Math.random() * 15 + 20 + 's';
    balloon.style.animationDelay = Math.random() * 10 + 's';
    balloon.style.width = Math.random() * 30 + 40 + 'px';
    balloon.style.opacity = Math.random() * 0.3 + 0.4;
    container.appendChild(balloon);
  }
}

// ===== 打字机效果 =====
/**
 * 初始化打字机祝福文字效果
 * @deprecated 已合并到 restartTypewriter
 */
function initTypewriter() {
  // 保留空函数以兼容旧调用
}

/**
 * 重新开始打字机效果
 * @param {string} text - 新的文本内容
 * @param {number} delay - 延迟开始的毫秒数
 */
function restartTypewriter(text, delay = 0) {
  const textEl = document.getElementById('typewriterText');
  if (!textEl) return;

  textEl.textContent = '';
  state.isTyping = true;
  let index = 0;

  function type() {
    if (index < text.length) {
      textEl.textContent += text.charAt(index);
      index++;
      setTimeout(type, CONFIG.typewriterSpeed);
    } else {
      state.isTyping = false;
    }
  }

  if (delay > 0) {
    setTimeout(type, delay);
  } else {
    type();
  }
}

// ===== 照片轮播 =====
/**
 * 初始化照片轮播组件
 */
function initPhotoCarousel() {
  const prevBtn = document.getElementById('prevPhoto');
  const nextBtn = document.getElementById('nextPhoto');
  const indicators = document.querySelectorAll('.indicator');
  const slides = document.querySelectorAll('.photo-slide');

  if (!slides.length) return;

  // 初始化第一张为active
  updatePhotoSlide(0);

  prevBtn.addEventListener('click', () => {
    state.currentPhotoIndex = (state.currentPhotoIndex - 1 + slides.length) % slides.length;
    updatePhotoSlide(state.currentPhotoIndex);
  });

  nextBtn.addEventListener('click', () => {
    state.currentPhotoIndex = (state.currentPhotoIndex + 1) % slides.length;
    updatePhotoSlide(state.currentPhotoIndex);
  });

  indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
      state.currentPhotoIndex = index;
      updatePhotoSlide(index);
    });
  });

  // 自动轮播
  setInterval(() => {
    state.currentPhotoIndex = (state.currentPhotoIndex + 1) % slides.length;
    updatePhotoSlide(state.currentPhotoIndex);
  }, 5000);
}

/**
 * 更新照片轮播当前显示
 * @param {number} index - 幻灯片索引
 */
function updatePhotoSlide(index) {
  const slides = document.querySelectorAll('.photo-slide');
  const indicators = document.querySelectorAll('.indicator');

  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });

  indicators.forEach((indicator, i) => {
    indicator.classList.toggle('active', i === index);
  });
}

// ===== 照片放大预览 =====
/**
 * 初始化照片放大模态框
 */
function initPhotoModal() {
  const modal = document.getElementById('photoModal');
  const modalImg = document.getElementById('modalImage');
  const closeBtn = document.getElementById('modalClose');
  const slides = document.querySelectorAll('.photo-slide img');

  if (!modal || !modalImg) return;

  slides.forEach((img) => {
    img.addEventListener('click', () => {
      modal.classList.add('show');
      modalImg.src = img.src;
    });
  });

  closeBtn.addEventListener('click', () => {
    modal.classList.remove('show');
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('show');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('show')) {
      modal.classList.remove('show');
    }
  });
}

// ===== 祝福卡片翻转 =====
/**
 * 初始化互动祝福卡片
 */
function initWishCards() {
  const cards = document.querySelectorAll('.wish-card');

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      card.classList.toggle('flipped');
      const cardIndex = card.dataset.card;
      if (card.classList.contains('flipped')) {
        state.flippedCards.add(cardIndex);
      } else {
        state.flippedCards.delete(cardIndex);
      }
    });

    // 键盘可访问性
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });
}

// ===== 音乐播放器 =====
/**
 * 初始化音乐播放器
 */
function initMusicPlayer() {
  const musicControl = document.getElementById('musicControl');
  const musicDisc = document.getElementById('musicDisc');
  const bgMusic = document.getElementById('bgMusic');

  if (!musicControl || !bgMusic) return;

  musicControl.addEventListener('click', () => {
    if (state.isMusicPlaying) {
      bgMusic.pause();
      musicDisc.classList.remove('playing');
      musicControl.classList.remove('playing');
      state.isMusicPlaying = false;
    } else {
      const playPromise = bgMusic.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            musicDisc.classList.add('playing');
            musicControl.classList.add('playing');
            state.isMusicPlaying = true;
          })
          .catch(() => {
            // 自动播放被阻止时，提示用户
            alert('请点击播放按钮开始播放生日歌 🎵');
          });
      }
    }
  });
}

// ===== 设置面板 =====
/**
 * 初始化自定义设置面板
 */
function initSettingsPanel() {
  const settingsBtn = document.getElementById('settingsBtn');
  const settingsPanel = document.getElementById('settingsPanel');
  const settingsClose = document.getElementById('settingsClose');
  const saveBtn = document.getElementById('saveSettingsBtn');

  if (!settingsBtn || !settingsPanel) return;

  // 填充当前设置
  populateSettingsForm();

  // 打开/关闭面板
  settingsBtn.addEventListener('click', () => {
    settingsPanel.classList.toggle('open');
  });

  settingsClose.addEventListener('click', () => {
    settingsPanel.classList.remove('open');
  });

  // 点击面板外部关闭
  document.addEventListener('click', (e) => {
    if (
      !settingsPanel.contains(e.target) &&
      !settingsBtn.contains(e.target) &&
      settingsPanel.classList.contains('open')
    ) {
      settingsPanel.classList.remove('open');
    }
  });

  // 保存设置
  saveBtn.addEventListener('click', saveSettings);

  // 照片上传预览
  for (let i = 1; i <= 4; i++) {
    const input = document.getElementById(`photoUpload${i}`);
    const preview = document.getElementById(`photoPreview${i}`);

    if (input && preview) {
      input.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (event) => {
            preview.classList.add('has-image');
            preview.innerHTML = `<img src="${event.target.result}" alt="照片${i}">`;
          };
          reader.readAsDataURL(file);
        }
      });
    }
  }
}

/**
 * 用当前设置填充表单
 */
function populateSettingsForm() {
  document.getElementById('settingTitle').value = state.settings.title;
  document.getElementById('settingName').value = state.settings.name;
  document.getElementById('settingAge').value = state.settings.age;
  document.getElementById('settingDate').value = state.settings.date;
  document.getElementById('settingMessage').value = state.settings.message;
  document.getElementById('settingFrom').value = state.settings.from;

  // 恢复照片预览
  state.settings.photos.forEach((photoData, index) => {
    if (photoData) {
      const preview = document.getElementById(`photoPreview${index + 1}`);
      if (preview) {
        preview.classList.add('has-image');
        preview.innerHTML = `<img src="${photoData}" alt="照片${index + 1}">`;
      }
    }
  });
}

/**
 * 保存设置并更新页面
 */
function saveSettings() {
  const title = document.getElementById('settingTitle').value.trim();
  const name = document.getElementById('settingName').value.trim();
  const age = parseInt(document.getElementById('settingAge').value) || 50;
  const date = document.getElementById('settingDate').value;
  const message = document.getElementById('settingMessage').value.trim();
  const from = document.getElementById('settingFrom').value.trim();

  state.settings = {
    ...state.settings,
    title: title || '妈妈，生日快乐！',
    name: name || '亲爱的妈妈',
    age: age,
    date: date,
    message: message || '祝您生日快乐！',
    from: from || '爱您的孩子'
  };

  // 收集照片数据
  const photoPreviews = document.querySelectorAll('.photo-upload-preview.has-image img');
  photoPreviews.forEach((img, index) => {
    if (index < 4) {
      state.settings.photos[index] = img.src;
    }
  });

  // 保存到 localStorage
  saveSettingsToStorage();

  // 应用到页面
  applySettings();

  // 关闭面板
  document.getElementById('settingsPanel').classList.remove('open');

  // 显示保存成功提示
  showToast('设置已保存！');
}

/**
 * 将设置保存到 localStorage
 */
function saveSettingsToStorage() {
  try {
    localStorage.setItem('birthdayWishSettings', JSON.stringify(state.settings));
  } catch (e) {
    console.warn('无法保存到 localStorage:', e);
  }
}

/**
 * 从 localStorage 加载设置
 */
function loadSettings() {
  try {
    const saved = localStorage.getItem('birthdayWishSettings');
    if (saved) {
      state.settings = { ...CONFIG.defaultSettings, ...JSON.parse(saved) };
    }
  } catch (e) {
    console.warn('无法从 localStorage 加载设置:', e);
  }

  applySettings();
}

/**
 * 将设置应用到页面显示
 */
function applySettings() {
  document.getElementById('mainTitle').textContent = state.settings.title;
  document.getElementById('greetingName').textContent = state.settings.name;
  document.getElementById('ageNumber').textContent = state.settings.age;
  document.getElementById('blessingFrom').textContent = `—— ${state.settings.from}`;

  // 首次加载时延迟启动打字机效果，配合页面入场动画
  const delay = state.isFirstLoad ? 1500 : 0;
  restartTypewriter(state.settings.message, delay);
  state.isFirstLoad = false;

  // 更新照片
  state.settings.photos.forEach((photoData, index) => {
    if (photoData) {
      const img = document.getElementById(`photo${index + 1}`);
      if (img) {
        img.src = photoData;
      }
    }
  });

  // 更新日期显示
  updateDateDisplay();
}

// ===== 日期显示 =====
/**
 * 更新页面上的生日日期显示
 */
function updateDateDisplay() {
  const dateEl = document.getElementById('footerDate');
  if (!dateEl) return;

  let dateStr;
  if (state.settings.date) {
    const date = new Date(state.settings.date);
    dateStr = formatDate(date);
  } else {
    const today = new Date();
    dateStr = formatDate(today);
  }

  dateEl.textContent = dateStr;
}

/**
 * 格式化日期为中文显示
 * @param {Date} date - 日期对象
 * @returns {string} 格式化后的日期字符串
 */
function formatDate(date) {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  return `${year}年${month}月${day}日`;
}

// ===== 滚动显示动画 =====
/**
 * 初始化滚动触发显示动画
 */
function initScrollReveal() {
  const sections = document.querySelectorAll('section');

  sections.forEach((section) => {
    section.classList.add('reveal');
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    }
  );

  sections.forEach((section) => {
    observer.observe(section);
  });
}

// ===== Toast 提示 =====
/**
 * 显示简短提示消息
 * @param {string} message - 提示内容
 */
function showToast(message) {
  const toast = document.createElement('div');
  toast.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: rgba(0, 0, 0, 0.8);
    color: white;
    padding: 16px 32px;
    border-radius: 12px;
    font-size: 1rem;
    z-index: 2000;
    animation: toastFade 2s ease forwards;
    pointer-events: none;
  `;
  toast.textContent = message;

  const style = document.createElement('style');
  style.textContent = `
    @keyframes toastFade {
      0% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
      20% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
      80% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
      100% { opacity: 0; transform: translate(-50%, -50%) scale(0.9); }
    }
  `;
  document.head.appendChild(style);
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
    style.remove();
  }, 2000);
}
