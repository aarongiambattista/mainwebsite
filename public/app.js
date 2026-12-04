(function () {
  'use strict';

  var CATEGORY_META = {
    weather: {
      label: 'Weather & Aviation',
      className: 'cat-weather',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>'
    },
    sports: {
      label: 'Sports & Gaming',
      className: 'cat-sports',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>'
    },
    tools: {
      label: 'Tools & Media',
      className: 'cat-tools',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>'
    },
    enterprise: {
      label: 'Enterprise & AI',
      className: 'cat-enterprise',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/></svg>'
    }
  };

  var ARROW_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>';
  var GITHUB_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>';
  var LOCK_ICON = '<svg class="repo-lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>';

  var PRIMARY_SITES = [
    {
      host: 'broadmoorweather.giambattista.io',
      url: 'https://broadmoorweather.giambattista.io',
      title: 'Broadmoor Weather Observatory',
      category: 'weather',
      platform: 'Azure Static Web Apps · Vue 3',
      repoUrl: 'https://github.com/aarongiambattista/vue-broadmoor-weather-20',
      repoLabel: 'vue-broadmoor-weather-20',
      description: 'Redesigned home weather observatory featuring interactive zoomable ECharts telemetry, 30-day and all-time hi/lo records, lightning-proximity alerts, and Aurora/Observatory themes.'
    },
    {
      host: 'broadmoor.giambattista.io',
      url: 'https://broadmoor.giambattista.io',
      title: 'Broadmoor Weather Dashboard (v1)',
      category: 'weather',
      platform: 'Azure Static Web Apps · Vue 3',
      repoUrl: 'https://github.com/aarongiambattista/vue-broadmoor-dashboard',
      repoLabel: 'vue-broadmoor-dashboard',
      description: 'Original live home weather station dashboard tracking current temperature, feels-like conditions, hourly through yearly rainfall totals, and recent lightning strikes.'
    },
    {
      host: 'puneweather.giambattista.io',
      url: 'https://puneweather.giambattista.io',
      title: 'Pune vs. US Cities Weather',
      category: 'weather',
      platform: 'Azure Static Web Apps',
      repoUrl: 'https://github.com/aarongiambattista/puneweather',
      repoLabel: 'puneweather',
      description: 'Side-by-side live temperature (°C/°F) and local-time comparison between Pune, Cebu City, and major US hubs including Cleveland, New York, Chicago, and Austin.'
    },
    {
      host: 'flightmaps.giambattista.io',
      url: 'https://flightmaps.giambattista.io',
      title: 'pi24 ADS-B Live Aircraft Map',
      category: 'weather',
      platform: 'Raspberry Pi · Cloudflare Tunnel',
      repoUrl: 'https://github.com/wiedehopf/tar1090',
      repoLabel: 'wiedehopf/tar1090',
      description: 'Real-time local aviation radar powered by a pi24 ADS-B receiver, displaying live aircraft positions, historical flight tracks, and an antenna coverage density heatmap.'
    },
    {
      host: 'flights.giambattista.io',
      url: 'https://flights.giambattista.io',
      title: 'Flightradar24 Feeder Status',
      category: 'weather',
      platform: 'Raspberry Pi · Cloudflare Tunnel',
      repoUrl: 'https://github.com/sdr-enthusiasts/docker-flightradar24',
      repoLabel: 'fr24feed',
      description: 'Live receiver health and diagnostics console for the local Flightradar24 ADS-B, Mode-S, and UAT feeder, tracking aircraft counts, MLAT sync, and uplink metrics.'
    },
    {
      host: 'nfl.giambattista.io',
      url: 'https://nfl.giambattista.io',
      title: 'NFL Gridiron Intelligence Hub',
      category: 'sports',
      platform: 'Azure SWA · Python Functions · SQL',
      repoUrl: 'https://github.com/aarongiambattista/NFL',
      repoLabel: 'NFL',
      description: 'Multi-decade NFL analytics hub covering seasons 1999–2026, backed by a live Python Azure Functions API and Azure SQL database for historical team, player, and game insights.'
    },
    {
      host: 'nfl2.giambattista.io',
      url: 'https://nfl2.giambattista.io',
      title: 'Gridiron Hub v2 — NFL Analytics',
      category: 'sports',
      platform: 'Azure Static Web Apps · React',
      repoUrl: 'https://github.com/aarongiambattista/NFL/tree/main/web-v2',
      repoLabel: 'NFL/web-v2',
      description: 'Next-generation React edition of the Gridiron Hub NFL analytics suite exploring historical performance metrics, team efficiency, and matchup trends (1999–2026).'
    },
    {
      host: 'gamerecs.giambattista.io',
      url: 'https://gamerecs.giambattista.io',
      title: 'Nextplay — Game Recommendations',
      category: 'sports',
      platform: 'Azure Static Web Apps · Central US',
      repoUrl: 'https://github.com/aarongiambattista/gamerecommendation',
      repoLabel: 'gamerecommendation',
      description: 'Personalized discovery engine that recommends tabletop board games and PC video games tailored directly to your BoardGameGeek shelf and Steam playtime.'
    },
    {
      host: 'startjameis.giambattista.io',
      url: 'https://startjameis.giambattista.io',
      title: 'Start Nineteen — Famous Jameis NY',
      category: 'sports',
      platform: 'Azure Static Web Apps',
      repoUrl: 'https://github.com/aarongiambattista/startjameis',
      repoLabel: 'startjameis',
      description: 'New York Giants fan microsite and statistical casebook ("Big Blue Nineteen") advocating to keep #19 Jameis Winston starting under center.'
    },
    {
      host: 'meals.giambattista.io',
      url: 'https://meals.giambattista.io',
      title: 'Meal Kit Value Evaluator',
      category: 'tools',
      platform: 'Azure Static Web Apps',
      repoUrl: 'https://github.com/aarongiambattista/mealserviceevaluation',
      repoLabel: 'mealserviceevaluation',
      description: 'Evaluates HelloFresh, Blue Apron, Home Chef, and Dinnerly meal plans one meal at a time against real supermarket ingredient prices from Kroger and US retail benchmarks.'
    },
    {
      host: 'myspeed.giambattista.io',
      url: 'https://myspeed.giambattista.io',
      title: 'MySpeed — Broadband Analytics',
      category: 'tools',
      platform: 'Self-Hosted · Cloudflare Tunnel',
      repoUrl: 'https://github.com/gnmyt/MySpeed',
      repoLabel: 'gnmyt/MySpeed',
      description: 'Automated internet speed-test analysis dashboard tracking broadband download, upload, and latency trends across a rolling 30-day history.'
    },
    {
      host: 'mexicanda.giambattista.io',
      url: 'https://mexicanda.giambattista.io',
      title: 'Mexican DA — Media Stream',
      category: 'tools',
      platform: 'Cloudflare Workers · R2',
      repoUrl: 'https://github.com/aarongiambattista/mexicanda',
      repoLabel: 'mexicanda',
      description: 'Edge-hosted media endpoint streaming a direct MP4 video clip from Cloudflare Workers and R2 object storage.'
    },
    {
      host: 'aptify.giambattista.io',
      url: 'https://aptify.giambattista.io/Aptify/',
      pathHint: '/Aptify/',
      title: 'Aptify Web',
      category: 'enterprise',
      platform: 'IIS · Cloudflare Tunnel',
      repoUrl: 'https://github.com/aarongiambattista/aptifyweb76stock',
      repoLabel: 'aptifyweb76stock',
      repoPrivate: true,
      description: 'Enterprise association management system (AMS) web client environment supporting CRM, membership operations, and back-office administration.'
    },
    {
      host: 'ebiz.giambattista.io',
      url: 'https://ebiz.giambattista.io/UI/',
      pathHint: '/UI/',
      title: 'Aptify e-Business (Modern UI)',
      category: 'enterprise',
      platform: 'IIS · Cloudflare Tunnel',
      repoUrl: 'https://github.com/aarongiambattista/ebizknockout',
      repoLabel: 'ebizknockout',
      repoPrivate: true,
      description: 'Modern responsive member portal and e-commerce storefront for Aptify e-Business catalog browsing, dues renewals, and event registration.'
    },
    {
      host: 'ebizclassic.giambattista.io',
      url: 'https://ebizclassic.giambattista.io',
      title: 'Aptify e-Business Classic',
      category: 'enterprise',
      platform: 'IIS · Cloudflare Tunnel',
      repoUrl: 'https://github.com/aarongiambattista/ebiz76stock',
      repoLabel: 'ebiz76stock',
      repoPrivate: true,
      description: 'Classic Aptify e-Business sample site showcasing product catalog search, shopping cart checkout, meeting calendars, and member sign-in flows.'
    },
    {
      host: 'si.giambattista.io',
      url: 'https://si.giambattista.io',
      title: 'Ollama AI Inference Endpoint',
      category: 'enterprise',
      platform: 'Ollama · Cloudflare Tunnel',
      repoUrl: 'https://github.com/ollama/ollama',
      repoLabel: 'ollama/ollama',
      description: 'Self-hosted local large language model (LLM) inference endpoint powered by Ollama and exposed securely via Cloudflare Tunnel.'
    },
    {
      host: 'vue.giambattista.io',
      url: 'https://vue.giambattista.io',
      title: 'Vue Edge Worker Sandbox',
      category: 'enterprise',
      platform: 'Cloudflare Workers',
      repoUrl: 'https://github.com/aarongiambattista/vue-broadmoor-weather',
      repoLabel: 'vue-broadmoor-weather',
      description: 'Lightweight Cloudflare Worker sandbox endpoint used for quick edge routing and serverless deployment verification.'
    }
  ];

  var MIRROR_SITES = [
    {
      host: 'nfl-container.giambattista.io',
      url: 'https://nfl-container.giambattista.io',
      category: 'sports',
      tag: 'Container App',
      repoUrl: 'https://github.com/aarongiambattista/NFL',
      repoLabel: 'NFL',
      description: 'Containerized deployment of NFL Gridiron Intelligence Hub (v1) running on Azure Container Apps in Central US.'
    },
    {
      host: 'nfl2-container.giambattista.io',
      url: 'https://nfl2-container.giambattista.io',
      category: 'sports',
      tag: 'Container App',
      repoUrl: 'https://github.com/aarongiambattista/NFL/tree/main/web-v2',
      repoLabel: 'NFL/web-v2',
      description: 'Containerized deployment of Gridiron Hub v2 (1999–2026 NFL analytics) running on Azure Container Apps in Central US.'
    },
    {
      host: 'mealevaluation-v1.giambattista.io',
      url: 'https://mealevaluation-v1.giambattista.io',
      category: 'tools',
      tag: 'Azure SWA · v1',
      repoUrl: 'https://github.com/aarongiambattista/mealserviceevaluation/tree/v1',
      repoLabel: 'mealserviceevaluation@v1',
      description: 'Version 1 release of Meal Kit Value supporting batch multi-screenshot OCR uploads (up to 10 meals) on Azure Static Web Apps.'
    },
    {
      host: 'mealevaluation-v2.giambattista.io',
      url: 'https://mealevaluation-v2.giambattista.io',
      category: 'tools',
      tag: 'Azure SWA · v2',
      repoUrl: 'https://github.com/aarongiambattista/mealserviceevaluation',
      repoLabel: 'mealserviceevaluation',
      description: 'Version 2 Azure Static Web Apps release of the Meal Kit Value meal-by-meal grocery cost comparison tool.'
    },
    {
      host: 'meals-cf.giambattista.io',
      url: 'https://meals-cf.giambattista.io',
      category: 'tools',
      tag: 'CF Workers',
      repoUrl: 'https://github.com/aarongiambattista/mealserviceevaluation',
      repoLabel: 'mealserviceevaluation',
      description: 'Cloudflare Workers edge mirror of the Meal Kit Value delivery-vs-grocery price evaluator.'
    },
    {
      host: 'meals-v1-cf.giambattista.io',
      url: 'https://meals-v1-cf.giambattista.io',
      category: 'tools',
      tag: 'CF Workers · v1',
      repoUrl: 'https://github.com/aarongiambattista/mealserviceevaluation/tree/v1',
      repoLabel: 'mealserviceevaluation@v1',
      description: 'Cloudflare Workers edge deployment of Meal Kit Value v1 (screenshot and pasted recipe analyzer).'
    },
    {
      host: 'meals-v2-cf.giambattista.io',
      url: 'https://meals-v2-cf.giambattista.io',
      category: 'tools',
      tag: 'CF Workers · v2',
      repoUrl: 'https://github.com/aarongiambattista/mealserviceevaluation',
      repoLabel: 'mealserviceevaluation',
      description: 'Cloudflare Workers edge deployment of Meal Kit Value v2.'
    },
    {
      host: 'meals-container.giambattista.io',
      url: 'https://meals-container.giambattista.io',
      category: 'tools',
      tag: 'Container App',
      repoUrl: 'https://github.com/aarongiambattista/mealserviceevaluation',
      repoLabel: 'mealserviceevaluation',
      description: 'Primary Azure Container Apps alias serving the containerized Meal Kit Value service.'
    },
    {
      host: 'mealevaluation-v1-container.giambattista.io',
      url: 'https://mealevaluation-v1-container.giambattista.io',
      category: 'tools',
      tag: 'Container · v1',
      repoUrl: 'https://github.com/aarongiambattista/mealserviceevaluation/tree/v1',
      repoLabel: 'mealserviceevaluation@v1',
      description: 'Containerized v1 build of the Meal Kit Value evaluator running on Azure Container Apps.'
    },
    {
      host: 'mealevaluation-v2-container.giambattista.io',
      url: 'https://mealevaluation-v2-container.giambattista.io',
      category: 'tools',
      tag: 'Container · v2',
      repoUrl: 'https://github.com/aarongiambattista/mealserviceevaluation',
      repoLabel: 'mealserviceevaluation',
      description: 'Containerized v2 build of the Meal Kit Value evaluator running on Azure Container Apps.'
    }
  ];

  var OTHER_DNS_RECORDS = [
    {
      host: 'api.broadmoor.giambattista.io',
      url: 'https://api.broadmoor.giambattista.io',
      state: 'Backend API',
      repoUrl: 'https://github.com/aarongiambattista/broadmoorapi',
      repoLabel: 'broadmoorapi',
      description: 'Azure Functions REST API CNAME (broadmoorapi.azurewebsites.net) supplying station telemetry to Broadmoor Weather.'
    },
    {
      host: 'minecraft.giambattista.io',
      url: 'https://minecraft.giambattista.io',
      state: 'TCP :25565',
      description: 'Dedicated Minecraft Java multiplayer game server address (paired with _minecraft SRV record).'
    },
    {
      host: 'sftp.giambattista.io',
      url: 'https://sftp.giambattista.io',
      state: 'SFTP Service',
      description: 'Secure file transfer protocol endpoint routed through Cloudflare Tunnel.'
    },
    {
      host: 'files.giambattista.io',
      url: 'https://files.giambattista.io',
      state: 'Dormant Tunnel',
      description: 'Cloudflare Tunnel hostname mapped for browser-based remote file sharing (currently unreachable).'
    },
    {
      host: 'dprlovesuso.giambattista.io',
      url: 'https://dprlovesuso.giambattista.io',
      state: 'R2 Bucket',
      description: 'Cloudflare R2 custom object-storage domain serving direct static media assets.'
    },
    {
      host: 'evan.giambattista.io',
      url: 'https://evan.giambattista.io',
      state: 'R2 Bucket',
      description: 'Cloudflare R2 custom object-storage domain for hosted media files.'
    },
    {
      host: 'gianni.giambattista.io',
      url: 'https://gianni.giambattista.io',
      state: 'R2 Bucket',
      description: 'Cloudflare R2 custom object-storage domain mapped to the cascarano bucket.'
    },
    {
      host: 'isdainmexico.giambattista.io',
      url: 'https://isdainmexico.giambattista.io',
      state: 'R2 Bucket',
      description: 'Cloudflare R2 custom object-storage domain for direct media assets.'
    },
    {
      host: 'jonesylovesthebills.giambattista.io',
      url: 'https://jonesylovesthebills.giambattista.io',
      state: 'R2 Bucket',
      description: 'Cloudflare R2 custom object-storage domain for Bills-themed shared media.'
    },
    {
      host: 'miguel.giambattista.io',
      url: 'https://miguel.giambattista.io',
      state: 'R2 Bucket',
      description: 'Cloudflare R2 custom object-storage domain for hosted media assets.'
    },
    {
      host: 'ai.giambattista.io',
      url: 'https://ai.giambattista.io',
      state: 'Dormant Tunnel',
      description: 'Cloudflare Tunnel endpoint reserved for local AI workstation web UI (origin currently offline).'
    },
    {
      host: 'bandwidth.giambattista.io',
      url: 'https://bandwidth.giambattista.io',
      state: 'Dormant Tunnel',
      description: 'Cloudflare Tunnel subdomain for local bandwidth monitoring (origin currently offline).'
    },
    {
      host: 'chat.giambattista.io',
      url: 'https://chat.giambattista.io',
      state: 'Dormant Tunnel',
      description: 'Cloudflare Tunnel subdomain reserved for self-hosted chat interface (origin currently stopped).'
    },
    {
      host: 'drive.giambattista.io',
      url: 'https://drive.giambattista.io',
      state: 'Dormant Tunnel',
      description: 'Cloudflare Tunnel subdomain for cloud drive web access (origin currently stopped).'
    },
    {
      host: 'jacobsucksatfantasy.giambattista.io',
      url: 'https://jacobsucksatfantasy.giambattista.io',
      state: 'Archived SWA',
      repoUrl: 'https://github.com/aarongiambattista/jacob-fantasty-roast',
      repoLabel: 'jacob-fantasty-roast',
      description: 'Legacy fantasy football banter CNAME pointing to a retired Azure Static Web App.'
    },
    {
      host: 'librespeed.giambattista.io',
      url: 'https://librespeed.giambattista.io',
      state: 'Dormant Tunnel',
      repoUrl: 'https://github.com/librespeed/speedtest',
      repoLabel: 'librespeed/speedtest',
      description: 'Self-hosted LibreSpeed HTML5 speed test tunnel endpoint (superseded by myspeed.giambattista.io).'
    },
    {
      host: 'music.giambattista.io',
      url: 'https://music.giambattista.io',
      state: 'Dormant Tunnel',
      description: 'Cloudflare Tunnel subdomain reserved for self-hosted music streaming (currently inactive).'
    },
    {
      host: 'speed.giambattista.io',
      url: 'https://speed.giambattista.io',
      state: 'Dormant Tunnel',
      description: 'Cloudflare Tunnel speed test endpoint (origin currently offline).'
    },
    {
      host: 'vuejsweather.giambattista.io',
      url: 'https://vuejsweather.giambattista.io',
      state: 'Archived SWA',
      repoUrl: 'https://github.com/aarongiambattista/vue-broadmoor-weather',
      repoLabel: 'vue-broadmoor-weather',
      description: 'Legacy Vue weather dashboard CNAME superseded by broadmoorweather.giambattista.io.'
    },
    {
      host: 'weather.giambattista.io',
      url: 'https://weather.giambattista.io',
      state: 'Legacy Record',
      description: 'Legacy placeholder DNS record superseded by broadmoorweather.giambattista.io.'
    },
    {
      host: 'wiki.giambattista.io',
      url: 'https://wiki.giambattista.io',
      state: 'Dormant Tunnel',
      description: 'Cloudflare Tunnel subdomain reserved for personal documentation wiki (currently unconfigured).'
    },
    {
      host: 'wordpress.giambattista.io',
      url: 'https://wordpress.giambattista.io',
      state: 'Dormant Tunnel',
      description: 'Cloudflare Tunnel subdomain reserved for WordPress sandbox instance (currently unconfigured).'
    }
  ];

  var activeCategory = 'all';
  var searchQuery = '';

  var primaryGrid = document.getElementById('primaryGrid');
  var mirrorsGrid = document.getElementById('mirrorsGrid');
  var mirrorsSection = document.getElementById('mirrorsSection');
  var otherDnsGrid = document.getElementById('otherDnsGrid');
  var otherDnsSection = document.getElementById('otherDnsSection');
  var dnsDrawer = document.getElementById('dnsDrawer');
  var emptyState = document.getElementById('emptyState');

  var primaryResultCount = document.getElementById('primaryResultCount');
  var mirrorResultCount = document.getElementById('mirrorResultCount');
  var otherDnsCount = document.getElementById('otherDnsCount');
  var statPrimaryCount = document.getElementById('statPrimaryCount');
  var statMirrorCount = document.getElementById('statMirrorCount');

  var searchInput = document.getElementById('searchInput');
  var categoryFilters = document.getElementById('categoryFilters');
  var resetFiltersBtn = document.getElementById('resetFiltersBtn');
  var themeToggle = document.getElementById('themeToggle');

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function matchesQuery(item, q) {
    if (!q) return true;
    var haystack = [
      item.host,
      item.title || '',
      item.description || '',
      item.platform || '',
      item.tag || '',
      item.state || '',
      item.category || '',
      item.repoLabel || '',
      item.repoUrl || ''
    ]
      .join(' ')
      .toLowerCase();
    return haystack.indexOf(q) !== -1;
  }

  function renderRepoPill(repoUrl, repoLabel, repoPrivate, isSmall) {
    if (!repoUrl) return '';
    var titleAttr = repoPrivate
      ? 'View private GitHub repository (' + repoLabel + ')'
      : 'View GitHub repository (' + repoLabel + ')';
    var cls = isSmall ? 'repo-link repo-link-sm' : 'repo-link';
    var lock = repoPrivate ? LOCK_ICON : '';
    return (
      '<a class="' + cls + '" href="' + escapeHtml(repoUrl) + '" target="_blank" rel="noopener noreferrer" title="' + escapeHtml(titleAttr) + '">' +
        GITHUB_ICON +
        '<span>' + escapeHtml(repoLabel || 'GitHub') + '</span>' +
        lock +
      '</a>'
    );
  }

  function renderPrimaryCard(site) {
    var meta = CATEGORY_META[site.category] || CATEGORY_META.tools;
    var pathBadge = site.pathHint
      ? '<span class="card-path-hint" title="Application entry path">' + escapeHtml(site.pathHint) + '</span>'
      : '';
    var repoPill = renderRepoPill(site.repoUrl, site.repoLabel, site.repoPrivate, false);

    return (
      '<article class="site-card">' +
        '<div>' +
          '<div class="card-top">' +
            '<span class="cat-badge ' + meta.className + '">' + meta.icon + escapeHtml(meta.label) + '</span>' +
            '<span class="external-arrow" aria-hidden="true">' + ARROW_ICON + '</span>' +
          '</div>' +
          '<h3 class="card-title">' +
            '<a class="card-main-link" href="' + escapeHtml(site.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(site.title) + '</a>' +
          '</h3>' +
          '<div class="card-host"><span class="status-dot" aria-hidden="true"></span>' + escapeHtml(site.host) + '</div>' +
          '<p class="card-desc">' + escapeHtml(site.description) + '</p>' +
        '</div>' +
        '<div class="card-footer">' +
          '<div class="card-footer-meta">' +
            '<span>' + escapeHtml(site.platform) + '</span>' +
            pathBadge +
          '</div>' +
          repoPill +
        '</div>' +
      '</article>'
    );
  }

  function renderMirrorCard(site) {
    var repoPill = renderRepoPill(site.repoUrl, site.repoLabel, site.repoPrivate, true);
    var footer = repoPill ? '<div class="mirror-footer">' + repoPill + '</div>' : '';

    return (
      '<article class="mirror-card">' +
        '<div>' +
          '<div class="mirror-top">' +
            '<a class="mirror-main-link mirror-host" href="' + escapeHtml(site.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(site.host) + '</a>' +
            '<span class="mirror-tag">' + escapeHtml(site.tag) + '</span>' +
          '</div>' +
          '<p class="mirror-desc">' + escapeHtml(site.description) + '</p>' +
        '</div>' +
        footer +
      '</article>'
    );
  }

  function renderOtherDnsItem(item) {
    var repoPill = renderRepoPill(item.repoUrl, item.repoLabel, item.repoPrivate, true);
    var foot = repoPill ? '<div class="dns-item-foot">' + repoPill + '</div>' : '';
    return (
      '<div class="dns-item">' +
        '<div class="dns-item-head">' +
          '<a class="dns-item-link" href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(item.host) + '</a>' +
          '<span class="dns-state">' + escapeHtml(item.state) + '</span>' +
        '</div>' +
        '<p>' + escapeHtml(item.description) + '</p>' +
        foot +
      '</div>'
    );
  }

  function render() {
    var q = searchQuery.trim().toLowerCase();

    var filteredPrimary = PRIMARY_SITES.filter(function (site) {
      var catOk = activeCategory === 'all' || site.category === activeCategory;
      return catOk && matchesQuery(site, q);
    });

    var filteredMirrors = MIRROR_SITES.filter(function (site) {
      var catOk = activeCategory === 'all' || site.category === activeCategory;
      return catOk && matchesQuery(site, q);
    });

    var filteredOther = OTHER_DNS_RECORDS.filter(function (item) {
      if (activeCategory !== 'all') return false;
      return matchesQuery(item, q);
    });

    primaryGrid.innerHTML = filteredPrimary.map(renderPrimaryCard).join('');
    emptyState.hidden = filteredPrimary.length > 0;
    primaryResultCount.textContent =
      filteredPrimary.length + (filteredPrimary.length === 1 ? ' site' : ' sites');

    mirrorsGrid.innerHTML = filteredMirrors.map(renderMirrorCard).join('');
    mirrorsSection.hidden = filteredMirrors.length === 0;
    mirrorResultCount.textContent =
      filteredMirrors.length + (filteredMirrors.length === 1 ? ' endpoint' : ' endpoints');

    otherDnsGrid.innerHTML = filteredOther.map(renderOtherDnsItem).join('');
    otherDnsSection.hidden = filteredOther.length === 0;
    otherDnsCount.textContent =
      filteredOther.length + (filteredOther.length === 1 ? ' record' : ' records');

    if (q && filteredOther.length > 0) {
      dnsDrawer.open = true;
    }
  }

  statPrimaryCount.textContent = String(PRIMARY_SITES.length);
  statMirrorCount.textContent = String(MIRROR_SITES.length);

  searchInput.addEventListener('input', function (e) {
    searchQuery = e.target.value || '';
    render();
  });

  categoryFilters.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-category]');
    if (!btn) return;
    activeCategory = btn.getAttribute('data-category') || 'all';
    var buttons = categoryFilters.querySelectorAll('button[data-category]');
    buttons.forEach(function (b) {
      var isCurrent = b === btn;
      b.classList.toggle('active', isCurrent);
      b.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
    });
    render();
  });

  resetFiltersBtn.addEventListener('click', function () {
    activeCategory = 'all';
    searchQuery = '';
    searchInput.value = '';
    var buttons = categoryFilters.querySelectorAll('button[data-category]');
    buttons.forEach(function (b) {
      var isAll = b.getAttribute('data-category') === 'all';
      b.classList.toggle('active', isAll);
      b.setAttribute('aria-pressed', isAll ? 'true' : 'false');
    });
    render();
  });

  themeToggle.addEventListener('click', function () {
    var current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    var next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('giam-theme', next);
    } catch (e) {}
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && document.activeElement !== searchInput) {
      var tag = (document.activeElement && document.activeElement.tagName) || '';
      if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
        e.preventDefault();
        searchInput.focus();
      }
    } else if (e.key === 'Escape' && document.activeElement === searchInput && searchInput.value) {
      searchInput.value = '';
      searchQuery = '';
      render();
    }
  });

  render();
})();
