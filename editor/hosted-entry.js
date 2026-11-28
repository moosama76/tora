/* global document,location,URL,URLSearchParams,fetch,localStorage,crypto */
const base = new URL('./', import.meta.url);
const manifest = await fetch(new URL('demos.json?v=rev-faaf-rev-1e4b-rev-f03f-rev-a4d6', base), {cache: 'no-store'}).then(r => {
  if (!r.ok) throw Error('Could not load Tora demo catalog.');
  return r.json();
});

const query = new URLSearchParams(location.search);
const requested = query.get('project') || manifest.defaultProject;
const resolvedId = manifest.aliases?.[requested] || requested;
const activeDemo = manifest.demos.find(d => d.id === resolvedId) || manifest.demos[0];

const seed = await fetch(new URL(activeDemo.seedFile + '?v=' + encodeURIComponent(activeDemo.revisionId), base), {cache: 'no-store'}).then(r => {
  if (!r.ok) throw Error('Could not load ' + activeDemo.name + '.');
  return r.json();
});

const storageKey = 'tora.hosted.review:' + seed.id;
let state;
try {
  state = JSON.parse(localStorage.getItem(storageKey) || 'null');
} catch {
  state = null;
}
if (!state || state.revisionId !== seed.metadata.expected.revisionId) {
  state = {
    revisionId: seed.metadata.expected.revisionId,
    storeUrl: seed.metadata.storeUrl ?? '',
    accepted: Boolean(seed.metadata.accepted),
    requests: [],
  };
}
const persist = () => {
  try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch { /* ignore */ }
};

const currentMetadata = () => ({
  ...seed.metadata,
  storeUrl: state.storeUrl,
  accepted: state.accepted,
  requests: state.requests,
});

globalThis.toraHostedReview = {
  async request(path, body) {
    const url = new URL(path, location.origin);
    const p = url.pathname;
    if (!body) {
      if (p.endsWith('/api/creation/capabilities')) return {networkTargets: [{"id":"standalone-browser-draft","label":"Browser Draft","shortLabel":"Browser","filenameSuffix":"draft","maxBytes":null,"sizeComparator":null,"packaging":"single-html","requiresStoreUrl":false,"hostKind":"browser","mraidVersion":null,"ruleVerificationStatus":"not-applicable","advisoryNote":"Local browser preview only; not an ad-network qualified export."},{"id":"unity-ads-ua-playable","label":"Unity Ads","shortLabel":"Unity","filenameSuffix":"unity","maxBytes":5000000,"sizeComparator":"<","packaging":"single-html","requiresStoreUrl":true,"hostKind":"mraid","mraidVersion":"3.0","ruleVerificationStatus":"verified","advisoryNote":"Static structure and mock-host lifecycle checks only. Verify the exact artifact in the network official preview tool and on physical iOS and Android devices before launch; this is not official network acceptance.","officialPreviewLabel":"Unity Ads Creative Testing tool"},{"id":"applovin-growth-playable","label":"AppLovin","shortLabel":"AppLovin","filenameSuffix":"applovin","maxBytes":5000000,"sizeComparator":"<=","packaging":"single-html","requiresStoreUrl":true,"hostKind":"mraid","mraidVersion":"2.0","ruleVerificationStatus":"verified","advisoryNote":"Static structure and mock-host lifecycle checks only. Verify the exact artifact in the network official preview tool and on physical iOS and Android devices before launch; this is not official network acceptance.","officialPreviewLabel":"AppLovin Playable Preview","officialPreviewUrl":"https://p.applov.in/playablePreview?create=1"},{"id":"ironsource-levelplay-playable","label":"ironSource / LevelPlay","shortLabel":"ironSource","filenameSuffix":"ironsource","maxBytes":5000000,"sizeComparator":"<=","packaging":"single-html","requiresStoreUrl":false,"hostKind":"dapi","mraidVersion":null,"ruleVerificationStatus":"verified","advisoryNote":"Static structure and mock-host lifecycle checks only. Verify the exact artifact in the network official preview tool and on physical iOS and Android devices before launch; this is not official network acceptance.","officialPreviewLabel":"ironSource / LevelPlay official test tool","officialPreviewUrl":"https://developers.is.com/ironsource-mobile/general/playable-ads/"},{"id":"meta-audience-playable","label":"Meta (Facebook & Instagram)","shortLabel":"Meta","filenameSuffix":"meta","maxBytes":2000000,"sizeComparator":"<=","packaging":"single-html","requiresStoreUrl":false,"hostKind":"meta","mraidVersion":null,"ruleVerificationStatus":"verified","advisoryNote":"Static structure and mock-host lifecycle checks only. Verify the exact artifact in the network official preview tool and on physical iOS and Android devices before launch; this is not official network acceptance.","officialPreviewLabel":"Meta Ads Manager playable preview","officialPreviewUrl":"https://www.facebook.com/business/ads/playable-ads"},{"id":"google-ads-app-playable","label":"Google Ads (App)","shortLabel":"Google Ads","filenameSuffix":"google","maxBytes":5000000,"sizeComparator":"<=","packaging":"zip","requiresStoreUrl":false,"hostKind":"google-exitapi","mraidVersion":null,"ruleVerificationStatus":"verified","advisoryNote":"Static structure and mock-host lifecycle checks only. Verify the exact artifact in the network official preview tool and on physical iOS and Android devices before launch; this is not official network acceptance.","officialPreviewLabel":"Google Ads HTML5 validation and App campaign preview","officialPreviewUrl":"https://support.google.com/google-ads/answer/1722124"},{"id":"mintegral-appgrowth-zip","label":"Mintegral","shortLabel":"Mintegral","filenameSuffix":"mintegral","maxBytes":5000000,"sizeComparator":"<=","packaging":"zip","requiresStoreUrl":false,"hostKind":"mintegral","mraidVersion":null,"ruleVerificationStatus":"verified","advisoryNote":"Static structure and mock-host lifecycle checks only. Verify the exact artifact in the network official preview tool and on physical iOS and Android devices before launch; this is not official network acceptance.","officialPreviewLabel":"Playturbo / Mintegral playable tester","officialPreviewUrl":"https://www.playturbo.com/review"},{"id":"tiktok-ads-playable","label":"TikTok","shortLabel":"TikTok","filenameSuffix":"tiktok","maxBytes":5000000,"sizeComparator":"<=","packaging":"zip","requiresStoreUrl":false,"hostKind":"tiktok","mraidVersion":null,"ruleVerificationStatus":"verified","advisoryNote":"Static structure and mock-host lifecycle checks only. Verify the exact artifact in the network official preview tool and on physical iOS and Android devices before launch; this is not official network acceptance.","officialPreviewLabel":"TikTok Ads Manager playable preview","officialPreviewUrl":"https://ads.tiktok.com/business/help/article/playable-ads"}]};
      if (p.endsWith('/api/demos')) return {demos: manifest.demos};
      if (p.endsWith('/review/connection')) return {configured: false, supportedProviders: []};
      if (p.endsWith('/review')) {
        if (url.searchParams.get('bundle') === '1') return {text: seed.bundleText};
        return currentMetadata();
      }
      if (p.endsWith('/render')) return seed.render;
      return seed.doc;
    }
    if (p.endsWith('/api/demos/open')) {
      const id = manifest.aliases?.[body.id] || body.id;
      const demo = manifest.demos.find(d => d.id === id);
      if (!demo) throw Error('E_NATIVE_NOT_FOUND');
      return {projectId: demo.id, name: demo.name, created: false, editorUrl: '?project=' + encodeURIComponent(demo.id)};
    }
    if (p.endsWith('/review')) {
      if (body.action === 'store') {
        state.storeUrl = body.url;
        persist();
        return currentMetadata();
      }
      if (body.action === 'request') {
        const req = {
          id: body.requestId || crypto.randomUUID(),
          expected: seed.metadata.expected,
          notes: body.notes || [],
          status: 'waiting',
          createdAt: Date.now(),
        };
        state.requests = [...state.requests.filter(r => r.id !== body.replacesRequestId), req];
        persist();
        return req;
      }
      if (body.action === 'discard') {
        state.requests = state.requests.map(r => r.id === body.requestId ? {...r, status: 'discarded'} : r);
        persist();
        return currentMetadata();
      }
      return currentMetadata();
    }
    if (p.endsWith('/export')) {
      if (body.target === 'standalone-browser-draft') return {html: seed.standaloneHtml || seed.exportedHtml};
      if (body.target === 'unity-ads-ua-playable') return {html: seed.unityHtml || seed.exportedHtml};
      if (body.target === 'applovin-growth-playable') return {html: seed.applovinHtml || seed.exportedHtml};
      const artifact = seed.networkArtifacts?.[body.target];
      if (!artifact) throw Error('E_NATIVE_UNSUPPORTED_TARGET');
      return artifact;
    }
    if (p.endsWith('/accept')) {
      state.accepted = true;
      persist();
      return {accepted: true};
    }
    throw Error('This action requires the local Tora editor server.');
  },
};

if (query.get('project') !== seed.id) {
  query.set('project', seed.id);
  globalThis.history.replaceState(null, '', '?' + query);
}

const {openReview} = await import('./review-editor.js?v=rev-faaf-rev-1e4b-rev-f03f-rev-a4d6');
await openReview(seed.id, currentMetadata());

const newLink = document.getElementById('review-new-link');
if (newLink) newLink.hidden = true;

const nav = document.querySelector('.review-header nav');
if (nav) {
  const back = document.createElement('a');
  back.className = 'review-button';
  back.href = '../';
  back.textContent = '← Tora';
  nav.prepend(back);
  const sponsor = document.createElement('a');
  sponsor.className = 'review-button';
  sponsor.href = 'https://github.com/sponsors/moosama76';
  sponsor.target = '_blank';
  sponsor.rel = 'noopener noreferrer';
  sponsor.textContent = 'Apache 2.0 · Sponsor Tora';
  nav.append(sponsor);
}
