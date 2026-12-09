<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vitepress';
import { useSiteData } from '../composables/useSiteData';

const { siteConfig } = useSiteData();
const router = useRouter();

interface OrbitNode {
  id: string;
  name: string;
  cx: number;
  cy: number;
  r: number;
  labelW: number;
  labelX: number;
  labelY: number;
  curveCx: number;
  curveCy: number;
  desc: string;
  href: string;
}

const orbitNodes: OrbitNode[] = [
  {
    id: 'united-kingdom',
    name: '英国 / 欧洲',
    cx: 210,
    cy: 64,
    r: 7,
    labelW: 84,
    labelX: 168,
    labelY: 26,
    curveCx: 214,
    curveCy: 126,
    desc: '英/德/法欧陆节点 · 服务欧洲区业务与跨区研究',
    href: '/regions/europe/'
  },
  {
    id: 'japan',
    name: '日本节点',
    cx: 410,
    cy: 102,
    r: 8,
    labelW: 70,
    labelX: 375,
    labelY: 64,
    curveCx: 350,
    curveCy: 124,
    desc: '东亚大容量出口 · 兼顾日常办公与 OpenAI 网页解锁',
    href: '/regions/japan/'
  },
  {
    id: 'taiwan',
    name: '台湾节点',
    cx: 432,
    cy: 186,
    r: 7,
    labelW: 70,
    labelX: 444,
    labelY: 174,
    curveCx: 356,
    curveCy: 172,
    desc: '繁体中文与巴哈姆特动画疯枢纽 · 需留意 IP 库识别',
    href: '/regions/taiwan/'
  },
  {
    id: 'hong-kong',
    name: '香港节点',
    cx: 386,
    cy: 260,
    r: 9,
    labelW: 70,
    labelX: 398,
    labelY: 248,
    curveCx: 342,
    curveCy: 222,
    desc: '华南近距亚太核心枢纽 · 低基础延迟但 AI 网页风控较严',
    href: '/regions/hong-kong/'
  },
  {
    id: 'singapore',
    name: '新加坡节点',
    cx: 320,
    cy: 330,
    r: 8,
    labelW: 82,
    labelX: 279,
    labelY: 350,
    curveCx: 310,
    curveCy: 276,
    desc: '东南亚核心互联节点 · Gemini/OpenAI 解锁测试高频区',
    href: '/regions/singapore/'
  },
  {
    id: 'malaysia',
    name: '马来西亚节点',
    cx: 174,
    cy: 322,
    r: 7,
    labelW: 92,
    labelX: 128,
    labelY: 344,
    curveCx: 204,
    curveCy: 276,
    desc: '东南亚低风控备选节点 · 光速云与快狸档案记载覆盖',
    href: '/regions/malaysia/'
  },
  {
    id: 'united-states',
    name: '美国节点',
    cx: 88,
    cy: 168,
    r: 8,
    labelW: 70,
    labelX: 53,
    labelY: 130,
    curveCx: 164,
    curveCy: 164,
    desc: '北美本土及原生 AI 落地 · 跨太平洋延迟较高但生态完整',
    href: '/regions/united-states/'
  }
];

const activeIndex = ref(3); // Default highlight: Hong Kong
const isHovering = ref(false);
const glowX = ref(72);
const glowY = ref(42);
let cycleTimer: ReturnType<typeof setInterval> | null = null;

const activeNode = computed(() => orbitNodes[activeIndex.value] || orbitNodes[0]);

function goRegion(href: string) {
  router.go(href);
}

function selectNode(idx: number) {
  activeIndex.value = idx;
  isHovering.value = true;
}

function handleHeroMouseMove(e: MouseEvent) {
  const el = e.currentTarget as HTMLElement | null;
  if (!el) return;
  const rect = el.getBoundingClientRect();
  if (rect.width > 0 && rect.height > 0) {
    glowX.value = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    glowY.value = Math.round(((e.clientY - rect.top) / rect.height) * 100);
  }
}

onMounted(() => {
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced) {
    cycleTimer = setInterval(() => {
      if (!isHovering.value) {
        activeIndex.value = (activeIndex.value + 1) % orbitNodes.length;
      }
    }, 4200);
  }
});

onUnmounted(() => {
  if (cycleTimer) clearInterval(cycleTimer);
});
</script>

<template>
  <section
    class="orbit-hero-wrap"
    :style="{
      '--glow-x': `${glowX}%`,
      '--glow-y': `${glowY}%`
    }"
    @mousemove="handleHeroMouseMove"
  >
    <div class="orbit-hero-ambient" aria-hidden="true"></div>

    <div class="orbit-hero-grid">
      <div class="orbit-hero-copy">
        <div class="orbit-hero-eyebrow">
          <span class="orbit-badge orbit-badge-gold">{{ siteConfig.concept }}</span>
          <span class="orbit-badge orbit-badge-primary">O-Orbit 环形科技编辑研究</span>
        </div>
        <p class="orbit-slogan">{{ siteConfig.slogan }}</p>
        <h1 class="orbit-hero-h1">
          机场推荐与全球节点指南：稳定机场、专线评测、套餐价格与网络技术研究
        </h1>
        <p class="orbit-hero-sub">
          {{ siteConfig.subtitle }} 机场O（JichangO）依托 34 家机场品牌档案、232 条结构化套餐记录、24 张实测截图证据与 O-Atlas 全球节点图谱，分离商业合作顺位与客观实测口径。
        </p>

        <div class="orbit-hero-cta">
          <a href="/recommend/" class="orbit-btn-primary">进入综合机场推荐</a>
          <a href="/regions/" class="orbit-btn-secondary">探索 O-Atlas 全球节点</a>
          <a href="/reviews/guangsuyun/" class="orbit-btn-secondary">光速云旗舰深评</a>
        </div>

        <div class="orbit-hero-metrics">
          <div>
            <strong>34</strong>
            <span>品牌全库档案</span>
          </div>
          <div>
            <strong>232</strong>
            <span>结构化套餐数据</span>
          </div>
          <div>
            <strong>24</strong>
            <span>原始实测截图证据</span>
          </div>
          <div>
            <strong>22</strong>
            <span>地区与区域专题</span>
          </div>
        </div>
      </div>

      <div
        class="orbit-hero-visual"
        @mouseenter="isHovering = true"
        @mouseleave="isHovering = false"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="520"
          height="400"
          viewBox="0 0 520 400"
          fill="none"
          role="img"
          aria-label="O-Orbit 全球节点概念导航图"
          class="orbit-hero-svg"
        >
          <defs>
            <radialGradient id="orbitCenterGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#E8EFEB" stop-opacity="0.9" />
              <stop offset="70%" stop-color="#F8F9F6" stop-opacity="0.35" />
              <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0" />
            </radialGradient>
          </defs>

          <rect width="520" height="400" rx="18" fill="#FFFFFF" stroke="#CCD9D3" stroke-width="1.4" />
          <circle cx="260" cy="200" r="174" fill="url(#orbitCenterGlow)" />

          <!-- Globe longitude/latitude guides -->
          <g opacity="0.65">
            <circle cx="260" cy="200" r="134" stroke="#DCE7E2" stroke-width="1.2" />
            <ellipse cx="260" cy="200" rx="134" ry="52" stroke="#E4ECE8" stroke-width="1.1" />
            <ellipse cx="260" cy="200" rx="58" ry="134" stroke="#E4ECE8" stroke-width="1.1" />
            <line x1="126" y1="200" x2="394" y2="200" stroke="#E4ECE8" stroke-width="1.1" />
            <line x1="260" y1="66" x2="260" y2="334" stroke="#E4ECE8" stroke-width="1.1" />
          </g>

          <!-- Primary rotating orbital ring (strictly inside 168px radius from 260,200) -->
          <g class="orbit-ring-cw">
            <ellipse
              cx="260"
              cy="200"
              rx="164"
              ry="68"
              transform="rotate(-22 260 200)"
              stroke="#B08A42"
              stroke-width="2"
              stroke-dasharray="5 5"
              opacity="0.88"
            />
            <circle cx="412" cy="138" r="4" fill="#B08A42" />
            <circle cx="108" cy="262" r="3" fill="#164C4A" />
          </g>

          <!-- Counter-rotating secondary ring -->
          <g class="orbit-ring-ccw">
            <ellipse
              cx="260"
              cy="200"
              rx="154"
              ry="62"
              transform="rotate(28 260 200)"
              stroke="#164C4A"
              stroke-width="1.4"
              opacity="0.34"
            />
            <circle cx="395" cy="272" r="3.2" fill="#164C4A" opacity="0.7" />
          </g>

          <!-- Static outer O ring -->
          <circle cx="260" cy="200" r="102" stroke="#164C4A" stroke-width="2.2" opacity="0.85" />

          <!-- Curved Bezier connection arcs from center (260,200) to region nodes -->
          <g v-for="(n, idx) in orbitNodes" :key="`arc-${n.id}`">
            <path
              :d="`M 260 200 Q ${n.curveCx} ${n.curveCy} ${n.cx} ${n.cy}`"
              fill="none"
              :stroke="activeNode.id === n.id ? '#B08A42' : '#CCD9D3'"
              :stroke-width="activeNode.id === n.id ? 2.4 : 1.2"
              :class="{ 'orbit-flow-line': activeNode.id === n.id }"
              stroke-dasharray="5 4"
            />
          </g>

          <!-- Center solid disc so arcs never cross through text -->
          <circle cx="260" cy="200" r="52" fill="#FFFFFF" stroke="#164C4A" stroke-width="2" />
          <circle cx="260" cy="200" r="46" fill="#F8F9F6" stroke="#E8EFEB" stroke-width="1" />
          <text x="260" y="196" text-anchor="middle" fill="#173A38" font-size="20" font-weight="800">机场O</text>
          <text x="260" y="216" text-anchor="middle" fill="#647C75" font-size="10" font-weight="700" letter-spacing="0.8">
            O-ATLAS INDEX
          </text>

          <!-- Interactive Region Nodes + Non-overlapping Pill Labels -->
          <g
            v-for="(n, idx) in orbitNodes"
            :key="n.id"
            role="link"
            tabindex="0"
            :aria-label="`探索${n.name}专题`"
            style="cursor: pointer"
            @click="goRegion(n.href)"
            @keydown.enter="goRegion(n.href)"
            @mouseenter="selectNode(idx)"
            @focus="selectNode(idx)"
          >
            <!-- Pulse wave ring on active node -->
            <circle
              v-if="activeNode.id === n.id"
              :cx="n.cx"
              :cy="n.cy"
              :r="n.r + 4"
              fill="none"
              stroke="#B08A42"
              stroke-width="1.8"
              class="orbit-radar-ring"
              :style="{ transformOrigin: `${n.cx}px ${n.cy}px` }"
            />
            <!-- Generous hit area -->
            <circle :cx="n.cx" :cy="n.cy" :r="n.r + 8" fill="transparent" />
            <!-- Node dot -->
            <circle
              :cx="n.cx"
              :cy="n.cy"
              :r="activeNode.id === n.id ? n.r + 1.5 : n.r"
              :fill="activeNode.id === n.id ? '#B08A42' : '#164C4A'"
              stroke="#FFFFFF"
              stroke-width="2.2"
            />
            <!-- Pill label -->
            <rect
              :x="n.labelX"
              :y="n.labelY"
              :width="n.labelW"
              height="22"
              rx="11"
              :fill="activeNode.id === n.id ? '#164C4A' : '#FFFFFF'"
              :stroke="activeNode.id === n.id ? '#164C4A' : '#CCD9D3'"
              stroke-width="1"
            />
            <text
              :x="n.labelX + n.labelW / 2"
              :y="n.labelY + 14.5"
              text-anchor="middle"
              :fill="activeNode.id === n.id ? '#FFFFFF' : '#173A38'"
              font-size="11"
              font-weight="700"
            >
              {{ n.name }}
            </text>
          </g>
        </svg>

        <div class="orbit-hero-caption">
          <span class="orbit-caption-dot" aria-hidden="true"></span>
          <div style="flex: 1">
            <strong>{{ activeNode.name }}：</strong>{{ activeNode.desc }}
            <a :href="activeNode.href" style="margin-left: 6px; font-weight: 700">查看专题 →</a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.orbit-hero-wrap {
  position: relative;
  overflow: hidden;
  background: var(--orbit-bg-surface);
  border: 1px solid var(--orbit-border);
  border-radius: var(--orbit-radius-lg);
  padding: 28px 30px;
  box-shadow: var(--orbit-shadow);
  margin-bottom: 24px;
}
.orbit-hero-ambient {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(
    480px circle at var(--glow-x, 72%) var(--glow-y, 42%),
    rgba(176, 138, 66, 0.08),
    rgba(22, 76, 74, 0.03) 45%,
    transparent 75%
  );
  transition: background 0.25s ease;
}
.orbit-hero-grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1.18fr 1fr;
  gap: 28px;
  align-items: center;
}
.orbit-hero-eyebrow {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}
.orbit-slogan {
  margin: 0 0 6px;
  color: var(--orbit-accent-dark);
  font-weight: 700;
  font-size: 14.5px;
  letter-spacing: 0.5px;
}
.orbit-hero-h1 {
  margin: 0 0 12px;
  font-size: 1.92rem;
  line-height: 1.3;
  color: var(--orbit-ink);
  font-weight: 800;
}
.orbit-hero-sub {
  margin: 0 0 18px;
  color: var(--orbit-muted);
  font-size: 15px;
  line-height: 1.72;
}
.orbit-hero-cta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 20px;
}
.orbit-hero-metrics {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  padding-top: 16px;
  border-top: 1px solid var(--orbit-mist);
}
.orbit-hero-metrics div {
  display: flex;
  flex-direction: column;
}
.orbit-hero-metrics strong {
  font-size: 1.4rem;
  color: var(--orbit-primary);
  font-family: var(--orbit-font-mono);
  line-height: 1.2;
}
.orbit-hero-metrics span {
  font-size: 12px;
  color: var(--orbit-muted);
}
.orbit-hero-visual {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.orbit-hero-svg {
  width: 100%;
  height: auto;
  display: block;
}
.orbit-hero-caption {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--orbit-bg-page);
  border: 1px solid var(--orbit-mist);
  border-radius: var(--orbit-radius-sm);
  padding: 10px 12px;
  font-size: 12.5px;
  color: var(--orbit-muted);
  min-height: 46px;
}
.orbit-caption-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--orbit-accent);
  flex-shrink: 0;
}

/* Orbital SVG Keyframes */
@keyframes orbitRotateCw {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
@keyframes orbitRotateCcw {
  from { transform: rotate(360deg); }
  to { transform: rotate(0deg); }
}
@keyframes orbitDashFlow {
  to { stroke-dashoffset: -36; }
}
@keyframes orbitRadarPulse {
  0% { transform: scale(1); opacity: 0.85; }
  100% { transform: scale(2.1); opacity: 0; }
}

.orbit-ring-cw {
  transform-box: view-box;
  transform-origin: 260px 200px;
  animation: orbitRotateCw 48s linear infinite;
}
.orbit-ring-ccw {
  transform-box: view-box;
  transform-origin: 260px 200px;
  animation: orbitRotateCcw 64s linear infinite;
}
.orbit-flow-line {
  animation: orbitDashFlow 1.6s linear infinite;
}
.orbit-radar-ring {
  transform-box: view-box;
  animation: orbitRadarPulse 2s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}

@media (prefers-reduced-motion: reduce) {
  .orbit-ring-cw,
  .orbit-ring-ccw,
  .orbit-flow-line,
  .orbit-radar-ring {
    animation: none !important;
  }
  .orbit-hero-ambient {
    display: none;
  }
}

@media (max-width: 960px) {
  .orbit-hero-grid {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 640px) {
  .orbit-hero-wrap {
    padding: 18px 16px;
  }
  .orbit-hero-h1 {
    font-size: 1.52rem;
  }
  .orbit-hero-metrics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .orbit-hero-ambient {
    display: none;
  }
}
</style>
