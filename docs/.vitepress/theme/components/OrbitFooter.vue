<script setup lang="ts">
import { useSiteData } from '../composables/useSiteData';

const { siteConfig } = useSiteData();
</script>

<template>
  <footer class="orbit-footer" data-pagefind-ignore>
    <div class="orbit-container">
      <div class="orbit-footer-grid">
        <div>
          <img
            src="/brand/logo-dark.svg"
            alt="机场O JichangO 深色标志"
            width="200"
            height="40"
          />
          <p style="margin: 14px 0 8px; color: #F8F9F6; font-weight: 700">
            {{ siteConfig.brandZh }} {{ siteConfig.brandEn }} · {{ siteConfig.slogan }}
          </p>
          <p style="margin: 0; font-size: 13.5px; color: #C2D3CE; line-height: 1.7">
            专注于全球节点地区图谱（O-Atlas）、网络线路与协议研究（O-Route）、历史测速证据观察（O-Scope）、网络使用场景矩阵（O-Matrix）与 34 家机场品牌消费决策支持。
          </p>
        </div>

        <div>
          <h3 style="margin: 0 0 12px; font-size: 15px; color: #EDE6D5">快捷研究栏目</h3>
          <ul style="list-style: none; padding: 0; margin: 0; display: grid; gap: 7px">
            <li><a href="/recommend/">机场推荐与排行榜</a></li>
            <li><a href="/regions/">O-Atlas 全球节点图谱</a></li>
            <li><a href="/reviews/">34 家品牌深度评测</a></li>
            <li><a href="/routes/">O-Route 网络线路研究</a></li>
            <li><a href="/pricing/">232 条套餐价格数据库</a></li>
            <li><a href="/scenarios/">O-Matrix 使用场景矩阵</a></li>
            <li><a href="/clients/">六大平台客户端与教程</a></li>
            <li><a href="/observatory/">O-Scope 历史性能观察</a></li>
            <li><a href="/brands/">机场品牌大全</a></li>
            <li><a href="/tools/">O-Compare 消费决策工具</a></li>
          </ul>
        </div>

        <div>
          <h3 style="margin: 0 0 12px; font-size: 15px; color: #EDE6D5">关于与可信度中心</h3>
          <ul style="list-style: none; padding: 0; margin: 0; display: grid; gap: 7px">
            <li><a href="/about/">关于机场O 与研究定位</a></li>
            <li><a href="/editorial-policy/">编辑原则与数据治理</a></li>
            <li><a href="/methodology/">评测与历史性能方法论</a></li>
            <li><a href="/evidence/">24 张实测证据中心</a></li>
            <li><a href="/facts/">事实知识库与冲突台账</a></li>
            <li><a href="/disclosure/">商业推广与联盟披露</a></li>
            <li><a href="/privacy/">隐私政策</a> · <a href="/terms/">使用条款</a></li>
            <li><a href="/contact/">内容纠错与联系方式</a></li>
            <li><a href="/changelog/">更新记录</a> · <a href="/sitemap/">HTML 网站地图</a></li>
            <li>
              站方联系 Telegram：
              <a :href="siteConfig.telegramUrl" target="_blank" rel="nofollow noopener noreferrer">
                {{ siteConfig.telegramHandle }}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="orbit-footer-bottom">
        <span>Copyright © {{ siteConfig.copyrightYear }} {{ siteConfig.brandZh }} {{ siteConfig.brandEn }} (jichango.homes)</span>
        <span>本站仅作为网络技术研究与独立信息整理门户，非任何第三方代理品牌官方客服。</span>
      </div>
    </div>
  </footer>
</template>
