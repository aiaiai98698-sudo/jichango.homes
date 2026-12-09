<script setup lang="ts">
import { ref } from 'vue';
import { useSiteData } from '../composables/useSiteData';

const { routes, protocols, ipTypes } = useSiteData();

const diagrams = [
  { id: 'direct-vs-relay', title: '直连与中转原理对照', file: '/diagrams/direct-vs-relay.svg', alt: '直连线路与国内中转专线线路原理对比示意图' },
  { id: 'iepl-vs-iplc', title: 'IEPL 与 IPLC 概念对照', file: '/diagrams/iepl-vs-iplc.svg', alt: 'IEPL 国际以太网专线与 IPLC 国际专线对比概念示意图' },
  { id: 'entry-vs-exit', title: '入口、跨境传输与落地出口', file: '/diagrams/entry-vs-exit.svg', alt: '网络入口、跨境传输通道与海外落地出口关系示意图' },
  { id: 'bgp-routing', title: 'BGP 多线动态路由入口', file: '/diagrams/bgp-routing.svg', alt: '电信联通移动 BGP 多线动态路由入口原理示意图' },
  { id: 'client-protocol-route', title: '客户端-内核-协议-线路四层模型', file: '/diagrams/client-protocol-route.svg', alt: '客户端软件、网络内核、加密协议与传输线路解耦模型示意图' },
  { id: 'latency-factors', title: '物理距离与实际延迟差异因素', file: '/diagrams/latency-factors.svg', alt: '为什么物理距离近仍可能出现高延迟的三层因素示意图' },
  { id: 'bandwidth-vs-speed', title: '标称端口带宽与实际速度区别', file: '/diagrams/bandwidth-vs-speed.svg', alt: '2.5Gbps 标称带宽与单用户实际下载 MB/s 差异示意图' },
  { id: 'traffic-multiplier', title: '流量倍率计算模型', file: '/diagrams/traffic-multiplier.svg', alt: '1x 与 2x/3x 流量倍率对套餐消耗的影响计算示意图' }
];

const activeDiag = ref(diagrams[0]);
</script>

<template>
  <section class="orbit-route-wrap">
    <h2 style="margin: 0 0 6px; font-size: 1.4rem; color: var(--orbit-ink)">
      O-Route 网络线路与协议研究中心
    </h2>
    <p style="margin: 0 0 18px; font-size: 13.5px; color: var(--orbit-muted)">
      严格区分传输线路（IEPL/IPLC）、路由机制（BGP）、传输协议（VLESS/Trojan/SS/Hy2）与出口 IP 属性，所有原理图均为技术概念示意。
    </p>

    <div class="orbit-diag-tabs">
      <button
        v-for="d in diagrams"
        :key="d.id"
        type="button"
        class="orbit-diag-tab"
        :class="{ active: activeDiag.id === d.id }"
        @click="activeDiag = d"
      >
        {{ d.title }}
      </button>
    </div>

    <div class="orbit-diag-stage">
      <img
        :src="activeDiag.file"
        :alt="activeDiag.alt"
        width="840"
        height="400"
        style="width: 100%; height: auto; display: block; border-radius: 10px"
      />
    </div>

    <div class="orbit-grid-3" style="margin-top: 20px">
      <div class="orbit-card">
        <h3 style="margin: 0 0 8px; font-size: 15px">传输与路由机制</h3>
        <ul style="margin: 0; padding-left: 18px; font-size: 13px">
          <li v-for="r in routes" :key="r.id">
            <a :href="`/routes/${r.slug}/`">{{ r.name }}</a>
          </li>
        </ul>
      </div>
      <div class="orbit-card">
        <h3 style="margin: 0 0 8px; font-size: 15px">主流代理协议</h3>
        <ul style="margin: 0; padding-left: 18px; font-size: 13px">
          <li v-for="p in protocols" :key="p.id">
            <a :href="`/routes/${p.id}/`">{{ p.name }}</a>：{{ p.summary.slice(0, 26) }}…
          </li>
        </ul>
      </div>
      <div class="orbit-card">
        <h3 style="margin: 0 0 8px; font-size: 15px">出口 IP 类型知识</h3>
        <ul style="margin: 0; padding-left: 18px; font-size: 13px">
          <li v-for="ip in ipTypes" :key="ip.id">
            <a :href="`/routes/${ip.id}/`">{{ ip.name }}</a>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.orbit-route-wrap {
  background: var(--orbit-bg-surface);
  border: 1px solid var(--orbit-border);
  border-radius: var(--orbit-radius-lg);
  padding: 24px;
  margin: 24px 0;
}
.orbit-diag-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}
.orbit-diag-tab {
  background: var(--orbit-bg-page);
  border: 1px solid var(--orbit-border);
  border-radius: var(--orbit-radius-sm);
  padding: 7px 12px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--orbit-ink);
  cursor: pointer;
}
.orbit-diag-tab.active {
  background: var(--orbit-primary);
  color: #FFFFFF;
  border-color: var(--orbit-primary);
}
.orbit-diag-stage {
  background: var(--orbit-bg-page);
  border: 1px solid var(--orbit-border);
  border-radius: var(--orbit-radius-md);
  padding: 10px;
}
</style>
