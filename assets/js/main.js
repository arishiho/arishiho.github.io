document.addEventListener('DOMContentLoaded', () => {
  // 1. 初始化控制按钮（即使语言没加载完也能点）
  initThemeToggle();
  initLangToggle();
  initSmoothScroll();
  initMusicPlayer();
  initStarTrackSystem();
  
  // 尝试自动播放（只在首次加载时）
  attemptAutoPlay();
});

// 2. 监听语言加载完成事件 (核心：重绘所有动态模块)
window.addEventListener('i18nLoaded', () => {
  console.log('[main] i18n loaded, rendering content...');
  initActivities();
  initAbout();
  initTimeline();
  initContactLinks();
});

// ================= 主题切换 (修复版) =================
function initThemeToggle() {
  const toggleBtn = document.querySelector('.theme-toggle');
  const htmlEl = document.documentElement;

  if (!toggleBtn) return;

  // 初始化状态
  const savedTheme = localStorage.getItem('theme') || 'light';
  htmlEl.setAttribute('data-theme', savedTheme);

  toggleBtn.addEventListener('click', () => {
    const currentTheme = htmlEl.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    // 设置 DOM 和存储
    htmlEl.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    console.log(`[Theme] Switched to ${newTheme}`);
  });
}

// ================= 语言切换 =================
function initLangToggle() {
  const toggleBtn = document.querySelector('.lang-toggle');
  if (!toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    const current = window.i18n.currentLang();
    const next = current === 'en' ? 'zh' : 'en';
    console.log(`[Lang] Switching to ${next}...`);
    window.i18n.changeLang(next);
  });
}

// ... (Previous code remains the same)

// ================= 1. 活动内容渲染 =================
function initActivities() {
  const grid = document.querySelector('.activities-grid');
  if (!grid) return;
  grid.innerHTML = ''; // 【关键】清空旧内容

  const activities = [
    { 
      img: "assets/images/Portfolio-01.png", 
      titleKey: "activities.item1.title", 
      descKey: "activities.item1.desc",
      tagsKey: "activities.item1.tags",
      link: "pages/activities/activity1.html"
    },
    { 
      img: "assets/images/Portfolio-02.png", 
      titleKey: "activities.item2.title", 
      descKey: "activities.item2.desc", 
      tagsKey: "activities.item2.tags",
      link: "pages/activities/activity2.html"
    },
    { 
      img: "assets/images/Portfolio-03.png", 
      titleKey: "activities.item3.title", 
      descKey: "activities.item3.desc", 
      tagsKey: "activities.item3.tags",
      link: "pages/activities/activity3.html"
    },
    { 
      img: "assets/images/Portfolio-01.png", 
      titleKey: "activities.item4.title", 
      descKey: "activities.item4.desc", 
      tagsKey: "activities.item4.tags",
      link: "pages/activities/activity4.html"
    },
    { 
      img: "assets/images/Portfolio-02.png", 
      titleKey: "activities.item5.title", 
      descKey: "activities.item5.desc", 
      tagsKey: "activities.item5.tags",
      link: "pages/activities/activity5.html"
    },
    { 
      img: "assets/images/Portfolio-03.png", 
      titleKey: "activities.item6.title", 
      descKey: "activities.item6.desc", 
      tagsKey: "activities.item6.tags",
      link: "pages/activities/activity6.html"
    }
  ];

  activities.forEach(p => {
    // 处理 Tags
    const tags = window.i18n.get(p.tagsKey);
    const tagsHtml = Array.isArray(tags) 
      ? `<div class="project-tags">${tags.map(t => `<span class="project-tag">${t}</span>`).join('')}</div>`
      : '';

    const card = document.createElement('div');
    card.className = 'card';
    card.style.cursor = 'pointer';
    card.innerHTML = `
      <div style="overflow:hidden;">
        <img src="${p.img}" alt="${window.i18n.get('activities.imgAlt')}" class="project-thumbnail">
      </div>
      <div class="project-info">
        <h3>${window.i18n.get(p.titleKey)}</h3>
        <p>${window.i18n.get(p.descKey)}</p>
        ${tagsHtml}
        <a href="${p.link}" class="project-link">${window.i18n.get('activities.viewDetail')}</a>
      </div>
    `;
    card.addEventListener('click', () => {
      window.location.href = p.link;
    });
    grid.appendChild(card);
  });
}

// ... (Rest of the code remains the same)

// ================= 2. 关于我们渲染 =================
function initAbout() {
  const container = document.querySelector('.about-content');
  if (!container) return;
  container.innerHTML = '';

  const about = document.createElement('div');
  about.className = 'about-text';
  about.innerHTML = `
    <p style="font-size: 1.1rem; line-height: 1.8; color: var(--text-main); max-width: 800px; margin: 0 auto; text-align: center;">
      ${window.i18n.get('about.content')}
    </p>
  `;
  container.appendChild(about);
}

// ================= 3. 时间轴渲染 =================
function initTimeline() {
  const container = document.querySelector('.timeline-container');
  if (!container) return;
  container.innerHTML = ''; // 【关键】清空

  const events = [
    "timeline.event6", "timeline.event5", "timeline.event4", 
    "timeline.event3", "timeline.event2", "timeline.event1"
  ];

  events.forEach(key => {
    const item = document.createElement('div');
    item.className = 'timeline-item';
    item.innerHTML = `
      <div class="timeline-dot"></div>
      <span class="timeline-date">${window.i18n.get(`${key}.date`)}</span>
      <div class="timeline-content">
        <h3>${window.i18n.get(`${key}.title`)}</h3>
        <p>${window.i18n.get(`${key}.desc`)}</p>
      </div>
    `;
    container.appendChild(item);
  });
}

// ================= 联系方式 =================
function initContactLinks() {
  const container = document.querySelector('.contact-links');
  if (!container) return;
  container.innerHTML = '';
  
  const contacts = [
    { icon: "fab fa-bilibili", key: "contact.bilibili", link: "#" },
    { icon: "fab fa-github", key: "contact.github", link: "#" },
    { icon: "fab fa-twitter", key: "contact.twitter", link: "#" },
    { icon: "fas fa-envelope", key: "contact.email", link: "mailto:ourwilds@example.com" }
  ];
  
  contacts.forEach(c => {
    const item = document.createElement('div');
    item.className = 'contact-item';
    item.innerHTML = `<a href="${c.link}" target="_blank"><i class="${c.icon}"></i><p>${window.i18n.get(c.key)}</p></a>`;
    container.appendChild(item);
  });
}

// ================= 平滑滚动 =================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ================= 音乐播放器 (简化版) =================
// 全局音乐播放器状态 - 移到函数外部确保作用域正确
let globalAudio = null;
let globalIsPlaying = false;
let autoPlayAttempted = false; // 标记是否已经尝试过自动播放
let saveProgressInterval = null; // 定时保存播放进度的定时器

// 从localStorage恢复播放状态
function restorePlaybackState() {
  const savedState = localStorage.getItem('musicPlayerState');
  if (savedState) {
    const state = JSON.parse(savedState);
    globalIsPlaying = state.isPlaying;
    console.log('Restored playback state:', globalIsPlaying, 'at time:', state.currentTime);
    return state;
  }
  return null;
}

// 保存播放状态到localStorage
function savePlaybackState() {
  const state = {
    isPlaying: globalIsPlaying,
    currentTime: globalAudio ? globalAudio.currentTime : 0,
    timestamp: Date.now()
  };
  localStorage.setItem('musicPlayerState', JSON.stringify(state));
  console.log('Saved playback state:', state.isPlaying, 'at time:', state.currentTime);
}

function initMusicPlayer() {
  const playBtn = document.getElementById('playBtn');
  
  if (!playBtn) {
    console.log('Play button not found on this page');
    return;
  }
  
  console.log('Initializing music player, current state:', globalIsPlaying);
  
  // 从localStorage恢复播放状态
  const savedState = restorePlaybackState();
  
  // 动态获取音乐文件路径（适应不同页面的路径）
  const musicSrc = getMusicPath();
  console.log('Music path:', musicSrc);
  
  // 每次都创建新的音频对象（因为页面切换会重置）
  console.log('Creating new audio object');
  globalAudio = new Audio(musicSrc);
  globalAudio.loop = true; // 循环播放
  globalAudio.volume = 0.5; // 默认音量 50%
  globalAudio.playbackRate = 1.0; // 原倍速播放
  
  // 恢复播放进度
  if (savedState && savedState.currentTime) {
    globalAudio.currentTime = savedState.currentTime;
    console.log('Restored audio time to:', savedState.currentTime);
  }
  
  // 定期保存播放进度（每秒保存一次）
  if (saveProgressInterval) {
    clearInterval(saveProgressInterval);
  }
  saveProgressInterval = setInterval(() => {
    if (globalIsPlaying && globalAudio) {
      const state = {
        isPlaying: globalIsPlaying,
        currentTime: globalAudio.currentTime,
        timestamp: Date.now()
      };
      localStorage.setItem('musicPlayerState', JSON.stringify(state));
    }
  }, 1000);
  
  // 如果之前在播放，恢复播放
  if (globalIsPlaying) {
    globalAudio.play().then(() => {
      console.log('Restored playback');
      syncAllPlayButtons();
    }).catch(error => {
      console.error('Failed to restore playback:', error);
      globalIsPlaying = false;
      syncAllPlayButtons();
    });
  }
  
  // 添加音频事件监听器
  globalAudio.addEventListener('ended', () => {
    console.log('Audio ended, restarting');
    globalAudio.currentTime = 0;
    if (globalIsPlaying) {
      globalAudio.play();
    }
  });
  
  globalAudio.addEventListener('error', (e) => {
    console.error('Audio loading error:', e);
    globalIsPlaying = false;
    savePlaybackState();
    const allPlayBtns = document.querySelectorAll('.play-btn');
    allPlayBtns.forEach(btn => {
      btn.innerHTML = '<i class="fas fa-play"></i>';
    });
  });
  
  // 页面卸载时保存播放进度
  window.addEventListener('beforeunload', () => {
    if (globalAudio && globalIsPlaying) {
      const state = {
        isPlaying: globalIsPlaying,
        currentTime: globalAudio.currentTime,
        timestamp: Date.now()
      };
      localStorage.setItem('musicPlayerState', JSON.stringify(state));
      console.log('Saved playback state on page unload');
    }
  });
  
  // 同步播放状态到当前页面
  syncPlayButtonState(playBtn);
  
  // 播放/暂停事件监听器（确保只添加一次）
  if (!playBtn.hasListener) {
    playBtn.hasListener = true;
    playBtn.addEventListener('click', (e) => {
      e.preventDefault();
      console.log('Play button clicked, current state:', globalIsPlaying);
      
      if (globalIsPlaying) {
        globalAudio.pause();
        globalIsPlaying = false;
        savePlaybackState();
        syncAllPlayButtons();
      } else {
        globalAudio.play().then(() => {
          globalIsPlaying = true;
          syncAllPlayButtons();
          console.log('Audio started playing');
        }).catch(error => {
          console.error('Audio play error:', error);
        });
      }
    });
  }
}

// 获取音乐文件路径（适应不同页面的路径）
function getMusicPath() {
  const currentPath = window.location.pathname;
  if (currentPath.includes('/pages/activities/')) {
    return '../../assets/music/Andrew Prahlow - Timber Hearth.mp3';
  } else if (currentPath.includes('/pages/')) {
    return '../assets/music/Andrew Prahlow - Timber Hearth.mp3';
  } else {
    return 'assets/music/Andrew Prahlow - Timber Hearth.mp3';
  }
}

// 同步所有播放按钮状态
function syncAllPlayButtons() {
  const allPlayBtns = document.querySelectorAll('.play-btn');
  allPlayBtns.forEach(btn => {
    if (globalIsPlaying) {
      btn.innerHTML = '<i class="fas fa-pause"></i>';
    } else {
      btn.innerHTML = '<i class="fas fa-play"></i>';
    }
  });
}

// 同步播放按钮状态
function syncPlayButtonState(playBtn) {
  if (globalIsPlaying) {
    playBtn.innerHTML = '<i class="fas fa-pause"></i>';
  } else {
    playBtn.innerHTML = '<i class="fas fa-play"></i>';
  }
}

// 尝试自动播放音乐
function attemptAutoPlay() {
  // 只在首次加载时尝试自动播放
  if (autoPlayAttempted) {
    console.log('Auto-play already attempted, skipping');
    return;
  }
  
  autoPlayAttempted = true;
  
  // 检查是否有保存的播放状态
  const savedState = localStorage.getItem('musicPlayerState');
  if (savedState) {
    console.log('Found saved playback state, will restore instead of auto-play');
    return;
  }
  
  if (globalAudio) {
    console.log('Attempting auto-play');
    globalAudio.play().then(() => {
      globalIsPlaying = true;
      syncAllPlayButtons();
      console.log('Auto-play started successfully');
    }).catch(error => {
      console.log('Auto-play blocked by browser policy:', error);
      globalIsPlaying = false;
      syncAllPlayButtons();
    });
  }
}

// 用户交互触发播放（如果自动播放被阻止）
document.addEventListener('click', () => {
  if (!globalIsPlaying && globalAudio) {
    console.log('User interaction triggering playback');
    globalAudio.play().then(() => {
      globalIsPlaying = true;
      syncAllPlayButtons();
      console.log('User interaction triggered playback');
    }).catch(error => {
      console.log('Play failed:', error);
    });
  }
}, { once: true });

// ================= 星轨系统 =================
function initStarTrackSystem() {
  const orbitContainer = document.querySelector('.orbit-container');
  const planetContainer = document.querySelector('.planet-container');
  const avatarContainer = document.querySelector('.avatar-container');
  if (!orbitContainer || !planetContainer || !avatarContainer) return;

  let orbitInterval = null;
  let planetInterval = null;
  const centerX = 140;
  const centerY = 140;
  const baseRadius = 80;
  const orbitSpacing = 40;

  function createOrbit() {
    const orbit = document.createElement('div');
    orbit.className = 'orbit-track';
    
    const width = baseRadius * 2;
    const height = baseRadius * 2;
    
    orbit.style.width = width + 'px';
    orbit.style.height = height + 'px';
    orbit.style.opacity = '0.4';
    
    orbitContainer.appendChild(orbit);
    
    let currentRadius = baseRadius;
    let currentAngle = 0;
    const startTime = Date.now();
    const duration = 6000;
    
    function animateOrbit() {
      const elapsed = Date.now() - startTime;
      const progress = elapsed / duration;
      
      if (progress >= 1) {
        orbit.remove();
        return;
      }
      
      currentRadius += 0.3;
      currentAngle += 0.01;
      
      const newWidth = currentRadius * 2;
      const newHeight = currentRadius * 2;
      
      orbit.style.width = newWidth + 'px';
      orbit.style.height = newHeight + 'px';
      orbit.style.opacity = 0.4 * (1 - progress);
      orbit.style.transform = `translate(-50%, -50%) rotate(${currentAngle}rad)`;
      
      requestAnimationFrame(animateOrbit);
    }
    
    animateOrbit();
  }

  function createPlanet() {
    const planet = document.createElement('div');
    planet.className = 'planet';
    
    const startAngle = Math.random() * Math.PI * 2;
    const startRadius = baseRadius;
    
    const x = centerX + startRadius * Math.cos(startAngle);
    const y = centerY + startRadius * Math.sin(startAngle);
    
    planet.style.left = x + 'px';
    planet.style.top = y + 'px';
    
    planetContainer.appendChild(planet);
    
    let currentAngle = startAngle;
    let currentRadius = startRadius;
    const startTime = Date.now();
    const duration = 6000;
    
    function animatePlanet() {
      const elapsed = Date.now() - startTime;
      const progress = elapsed / duration;
      
      if (progress >= 1) {
        planet.remove();
        return;
      }
      
      currentAngle += 0.02;
      currentRadius += 0.3;
      
      const newX = centerX + currentRadius * Math.cos(currentAngle);
      const newY = centerY + currentRadius * Math.sin(currentAngle);
      
      planet.style.left = newX + 'px';
      planet.style.top = newY + 'px';
      planet.style.opacity = 1 - progress;
      planet.style.transform = `scale(${1 - progress * 0.8})`;
      
      requestAnimationFrame(animatePlanet);
    }
    
    animatePlanet();
  }

  function startPlanets() {
    if (!orbitInterval) {
      orbitInterval = setInterval(createOrbit, 2000);
    }
    if (!planetInterval) {
      planetInterval = setInterval(createPlanet, 1500);
    }
  }

  function stopPlanets() {
    if (orbitInterval) {
      clearInterval(orbitInterval);
      orbitInterval = null;
    }
    if (planetInterval) {
      clearInterval(planetInterval);
      planetInterval = null;
    }
    
    const orbits = orbitContainer.querySelectorAll('.orbit-track');
    orbits.forEach(orbit => {
      orbit.style.transition = 'opacity 0.3s ease';
      orbit.style.opacity = '0';
      
      setTimeout(() => {
        orbit.remove();
      }, 300);
    });
    
    const planets = planetContainer.querySelectorAll('.planet');
    planets.forEach(planet => {
      planet.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      planet.style.opacity = '0';
      planet.style.transform = 'scale(0)';
      
      setTimeout(() => {
        planet.remove();
      }, 300);
    });
  }

  avatarContainer.addEventListener('mouseenter', startPlanets);
  avatarContainer.addEventListener('mouseleave', stopPlanets);
}