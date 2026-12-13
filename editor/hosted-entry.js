/* global document,location,URL,URLSearchParams,fetch,localStorage,indexedDB,crypto */
import {
  summarizeQuickEdit,
  applyQuickEditInMemory,
  emptyVariantStore,
  extractLocalizableStrings,
  visibleStringVariables,
  validateVariantStore,
  materializeVariant,
  createPresetOverlay,
  projectBundle,
  readProjectBundle,
  networkTargets,
  acceptsTargetBytes,
  references,
} from './sandbox-core.js?v=initial-initial-initial-initial-initial-initial';

const base = new URL('./', import.meta.url);
const manifest = await fetch(new URL('demos.json?v=initial-initial-initial-initial-initial-initial', base), {cache: 'no-store'}).then(r => {
  if (!r.ok) throw Error('Could not load Tora demo catalog.');
  return r.json();
});

function openSandboxDb() {
  return new Promise((resolveDb, rejectDb) => {
    if (typeof indexedDB === 'undefined') { resolveDb(null); return; }
    const req = indexedDB.open('tora-hosted-sandbox', 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains('imports')) req.result.createObjectStore('imports');
    };
    req.onsuccess = () => resolveDb(req.result);
    req.onerror = () => rejectDb(req.error);
  }).catch(() => null);
}

async function saveImportedBundle(id, payload) {
  const db = await openSandboxDb();
  if (!db) throw Error('Browser storage is unavailable for large project imports.');
  await new Promise((res, rej) => {
    const tx = db.transaction('imports', 'readwrite');
    tx.objectStore('imports').put(payload, id);
    tx.oncomplete = () => res();
    tx.onerror = () => rej(tx.error);
  });
}

async function loadImportedBundle(id) {
  const db = await openSandboxDb();
  if (!db) return null;
  return new Promise(res => {
    const tx = db.transaction('imports', 'readonly');
    const get = tx.objectStore('imports').get(id);
    get.onsuccess = () => res(get.result ?? null);
    get.onerror = () => res(null);
  });
}

const query = new URLSearchParams(location.search);
const requested = query.get('project') || manifest.defaultProject;
const isImported = query.get('imported') === '1';
const resolvedId = manifest.aliases?.[requested] || requested;

let seed = null;
if (isImported && requested) {
  const saved = await loadImportedBundle(requested);
  if (saved) {
    const assetsList = saved.project.assets.map(a => ({...a, data: saved.assets[a.hash]}));
    seed = {
      id: saved.project.projectId,
      meta: {id: saved.project.projectId, name: saved.project.creativeBrief?.goal ?? saved.project.projectId},
      doc: {project: saved.project, revisionId: saved.project.revisionId},
      render: {assets: assetsList},
      metadata: {
        expected: {revisionId: saved.project.revisionId, contentHash: 'sha256:imported'},
        accepted: false,
        canUndo: false,
        canRedo: false,
        name: saved.project.creativeBrief?.goal ?? saved.project.projectId,
        storeUrl: saved.project.base?.storeUrl ?? '',
        moments: saved.project.gameplay?.some(b => b.kind === 'match-board') && saved.project.variables?.some(v => v.id === 'harvest.phase')
          ? [{id: 'opening', label: 'Opening'}, {id: 'first-harvest', label: 'First harvest'}, {id: 'end-card', label: 'End card'}, ...(saved.project.gameplay.some(b => b.id === 'harvest.deadline') ? [{id: 'timeout', label: 'Timeout'}] : [])]
          : [
              {id: 'opening', label: 'Opening'},
              {id: 'first-input', label: 'First input'},
              ...(saved.project.scenes?.some(s => s.role === 'end-card') ? [{id: 'end-card', label: 'End card'}, {id: 'timeout', label: 'Timeout'}] : []),
            ],
        targets: [],
        scopes: [],
        requests: [],
        variants: saved.variants ?? emptyVariantStore(),
      },
      imported: true,
      importToken: saved.importToken ?? null,
    };
  }
}

if (!seed) {
  const activeDemo = manifest.demos.find(d => d.id === resolvedId) || manifest.demos[0];
  seed = await fetch(new URL(activeDemo.seedFile + '?v=' + encodeURIComponent(activeDemo.revisionId), base), {cache: 'no-store'}).then(r => {
    if (!r.ok) throw Error('Could not load ' + activeDemo.name + '.');
    return r.json();
  });
}

const storageKey = 'tora.hosted.sandbox.v2:' + seed.id;
const seedVersionKey = seed.importToken ?? seed.metadata.expected.revisionId;
let savedState = null;
try {
  savedState = JSON.parse(localStorage.getItem(storageKey) || 'null');
} catch {
  savedState = null;
}

const initialProject = structuredClone(seed.doc.project);
const history = [initialProject];
const revisionIds = [seed.metadata.expected.revisionId];
let historyIndex = 0;
let variantsStore = structuredClone(seed.metadata.variants?.variants ? {
  format: seed.metadata.variants.format || 'tora-variants-1',
  revision: seed.metadata.variants.revision || 0,
  variants: seed.metadata.variants.variants,
} : emptyVariantStore());
let accepted = Boolean(seed.metadata.accepted);
let requests = [];

if (savedState && savedState.seedRevisionId === seedVersionKey) {
  if (savedState.project) {
    const revId = /^rev-[a-f0-9-]{36}$/.test(savedState.project.revisionId) ? savedState.project.revisionId : 'rev-' + crypto.randomUUID();
    savedState.project.revisionId = revId;
    history.push(savedState.project);
    revisionIds.push(revId);
    historyIndex = history.length - 1;
  }
  if (savedState.variantsStore) variantsStore = savedState.variantsStore;
  accepted = Boolean(savedState.accepted);
  requests = Array.isArray(savedState.requests) ? savedState.requests : [];
}

const currentProject = () => history[historyIndex];
const revisionIdFor = index => revisionIds[index] ?? seed.metadata.expected.revisionId;
const pushRevision = nextProject => {
  history.splice(historyIndex + 1);
  revisionIds.splice(historyIndex + 1);
  const nextRev = 'rev-' + crypto.randomUUID();
  nextProject.revisionId = nextRev;
  history.push(nextProject);
  revisionIds.push(nextRev);
  historyIndex = history.length - 1;
};
const contentHashFor = proj => 'sha256:sandbox-' + JSON.stringify(proj).length + '-' + historyIndex;
const variantHashFor = store => 'sha256:variants-' + store.revision + '-' + JSON.stringify(store.variants).length;

function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({
      seedRevisionId: seedVersionKey,
      project: historyIndex > 0 ? currentProject() : null,
      variantsStore,
      accepted,
      requests,
    }));
  } catch { /* ignore quota errors */ }
}

function listVariantsPayload() {
  const proj = currentProject();
  const validation = validateVariantStore(variantsStore, proj, {failOnOrphans: false, failOnIncomplete: false});
  const localizable = extractLocalizableStrings(proj);
  const visible = visibleStringVariables(proj);
  localizable.variables = Object.fromEntries(
    (proj.variables ?? []).filter(v => v.type === 'string' && visible.has(v.id)).map(v => [v.id, v.initial]),
  );
  return {
    ...variantsStore,
    hash: variantHashFor(variantsStore),
    diagnostics: [...validation.diagnostics, ...validation.orphans, ...validation.incomplete],
    localizable,
    baseRevisionId: revisionIdFor(historyIndex),
    baseContentHash: contentHashFor(proj),
  };
}

function estimateHostedBudget(targetId, variantId) {
  const target = networkTargets.find(item => item.id === targetId) ?? networkTargets[0];
  let proj = currentProject();
  if (variantId && variantId !== 'base') {
    const found = variantsStore.variants.find(item => item.id === variantId);
    if (found) proj = materializeVariant(proj, found);
  }
  const used = new Set(references([proj.components, proj.gameplay, proj.events, proj.eventBindings]));
  let images2dBytes = 0, models3dBytes = 0, audioBytes = 0, fontsBytes = 0;
  const perAsset = (proj.assets ?? []).map(asset => {
    const b = Number(asset.bytes ?? 0);
    if (asset.mime?.startsWith('image/')) images2dBytes += b;
    else if (asset.mime?.startsWith('audio/')) audioBytes += b;
    else if (asset.mime?.startsWith('font/')) fontsBytes += b;
    else models3dBytes += b;
    return {id: asset.id, rawBytes: b, bytes: b, unused: !used.has(asset.id)};
  });
  const baseOverhead = proj.components.some(c => c.contract === 'native.stage3d.v1') ? 480000 : 120000;
  const totalBytes = Math.round((images2dBytes + models3dBytes + audioBytes + fontsBytes) * 1.34 + baseOverhead);
  const status = !acceptsTargetBytes(target, totalBytes) ? 'over' : target.maxBytes !== null && totalBytes >= target.maxBytes * 0.95 ? 'tight' : 'ok';
  return {
    target: target.id,
    variantId: variantId ?? 'base',
    measurement: 'estimated',
    status,
    totalBytes,
    targetLimitBytes: target.maxBytes,
    images2dBytes,
    models3dBytes,
    audioBytes,
    fontsBytes,
    unusedAssetCount: perAsset.filter(a => a.unused).length,
    topAssets: [...perAsset].sort((a, b) => b.rawBytes - a.rawBytes).slice(0, 3),
  };
}

const currentMetadata = () => {
  const proj = currentProject();
  return {
    ...seed.metadata,
    expected: {revisionId: revisionIdFor(historyIndex), contentHash: contentHashFor(proj)},
    name: proj.creativeBrief?.goal ?? seed.metadata.name,
    storeUrl: proj.base?.storeUrl ?? '',
    accepted,
    canUndo: historyIndex > 0,
    canRedo: historyIndex < history.length - 1,
    quickEdit: summarizeQuickEdit(proj),
    variants: listVariantsPayload(),
    requests,
  };
};

globalThis.toraHostedReview = {
  async request(path, body) {
    const url = new URL(path, location.origin);
    const p = url.pathname;
    if (!body) {
      if (p.endsWith('/api/creation/capabilities')) return {networkTargets: [{"id":"standalone-browser-draft","label":"Browser Draft","shortLabel":"Browser","filenameSuffix":"draft","maxBytes":null,"sizeComparator":null,"packaging":"single-html","requiresStoreUrl":false,"hostKind":"browser","mraidVersion":null,"ruleVerificationStatus":"not-applicable","advisoryNote":"Local browser preview only; not an ad-network qualified export."},{"id":"unity-ads-ua-playable","label":"Unity Ads","shortLabel":"Unity","filenameSuffix":"unity","maxBytes":5000000,"sizeComparator":"<","packaging":"single-html","requiresStoreUrl":true,"hostKind":"mraid","mraidVersion":"3.0","ruleVerificationStatus":"verified","advisoryNote":"Static structure and mock-host lifecycle checks only. Verify the exact artifact in the network official preview tool and on physical iOS and Android devices before launch; this is not official network acceptance.","officialPreviewLabel":"Unity Ads Creative Testing tool"},{"id":"applovin-growth-playable","label":"AppLovin","shortLabel":"AppLovin","filenameSuffix":"applovin","maxBytes":5000000,"sizeComparator":"<=","packaging":"single-html","requiresStoreUrl":true,"hostKind":"mraid","mraidVersion":"2.0","ruleVerificationStatus":"verified","advisoryNote":"Static structure and mock-host lifecycle checks only. Verify the exact artifact in the network official preview tool and on physical iOS and Android devices before launch; this is not official network acceptance.","officialPreviewLabel":"AppLovin Playable Preview","officialPreviewUrl":"https://p.applov.in/playablePreview?create=1"},{"id":"ironsource-levelplay-playable","label":"ironSource / LevelPlay","shortLabel":"ironSource","filenameSuffix":"ironsource","maxBytes":5000000,"sizeComparator":"<=","packaging":"single-html","requiresStoreUrl":false,"hostKind":"dapi","mraidVersion":null,"ruleVerificationStatus":"verified","advisoryNote":"Static structure and mock-host lifecycle checks only. Verify the exact artifact in the network official preview tool and on physical iOS and Android devices before launch; this is not official network acceptance.","officialPreviewLabel":"ironSource / LevelPlay official test tool","officialPreviewUrl":"https://developers.is.com/ironsource-mobile/general/playable-ads/"},{"id":"meta-audience-playable","label":"Meta (Facebook & Instagram)","shortLabel":"Meta","filenameSuffix":"meta","maxBytes":2000000,"sizeComparator":"<=","packaging":"single-html","requiresStoreUrl":false,"hostKind":"meta","mraidVersion":null,"ruleVerificationStatus":"verified","advisoryNote":"Static structure and mock-host lifecycle checks only. Verify the exact artifact in the network official preview tool and on physical iOS and Android devices before launch; this is not official network acceptance.","officialPreviewLabel":"Meta Ads Manager playable preview","officialPreviewUrl":"https://www.facebook.com/business/ads/playable-ads"},{"id":"google-ads-app-playable","label":"Google Ads (App)","shortLabel":"Google Ads","filenameSuffix":"google","maxBytes":5000000,"sizeComparator":"<=","packaging":"zip","requiresStoreUrl":false,"hostKind":"google-exitapi","mraidVersion":null,"ruleVerificationStatus":"verified","advisoryNote":"Static structure and mock-host lifecycle checks only. Verify the exact artifact in the network official preview tool and on physical iOS and Android devices before launch; this is not official network acceptance.","officialPreviewLabel":"Google Ads HTML5 validation and App campaign preview","officialPreviewUrl":"https://support.google.com/google-ads/answer/1722124"},{"id":"mintegral-appgrowth-zip","label":"Mintegral","shortLabel":"Mintegral","filenameSuffix":"mintegral","maxBytes":5000000,"sizeComparator":"<=","packaging":"zip","requiresStoreUrl":false,"hostKind":"mintegral","mraidVersion":null,"ruleVerificationStatus":"verified","advisoryNote":"Static structure and mock-host lifecycle checks only. Verify the exact artifact in the network official preview tool and on physical iOS and Android devices before launch; this is not official network acceptance.","officialPreviewLabel":"Playturbo / Mintegral playable tester","officialPreviewUrl":"https://www.playturbo.com/review"},{"id":"tiktok-ads-playable","label":"TikTok","shortLabel":"TikTok","filenameSuffix":"tiktok","maxBytes":5000000,"sizeComparator":"<=","packaging":"zip","requiresStoreUrl":false,"hostKind":"tiktok","mraidVersion":null,"ruleVerificationStatus":"verified","advisoryNote":"Static structure and mock-host lifecycle checks only. Verify the exact artifact in the network official preview tool and on physical iOS and Android devices before launch; this is not official network acceptance.","officialPreviewLabel":"TikTok Ads Manager playable preview","officialPreviewUrl":"https://ads.tiktok.com/business/help/article/playable-ads"}]};
      if (p.endsWith('/api/projects')) return {projects: []};
      if (p.endsWith('/api/starters')) return {starters: [], templates: []};
      if (p.endsWith('/api/demos')) return {demos: manifest.demos};
      if (p.endsWith('/budget')) {
        return estimateHostedBudget(url.searchParams.get('target') || 'unity-ads-ua-playable', url.searchParams.get('variant') || 'base');
      }
      if (p.endsWith('/variants')) {
        const variantId = url.searchParams.get('variant');
        if (!variantId) return listVariantsPayload();
        const variant = variantsStore.variants.find(item => item.id === variantId);
        if (!variant) throw Error('E_NATIVE_NOT_FOUND');
        return {project: materializeVariant(currentProject(), variant), variant};
      }
      if (p.endsWith('/review')) {
        if (url.searchParams.get('bundle') === '1') {
          const assetsMap = Object.fromEntries((seed.render?.assets ?? []).map(a => [a.hash, a.data]));
          return {text: projectBundle(currentProject(), assetsMap, variantsStore.variants.length ? variantsStore : undefined)};
        }
        return currentMetadata();
      }
      if (p.endsWith('/render')) return structuredClone(seed.render);
      return {project: structuredClone(currentProject()), revisionId: revisionIdFor(historyIndex), contentHash: contentHashFor(currentProject())};
    }
    if (p.endsWith('/api/demos/open')) {
      const id = manifest.aliases?.[body.id] || body.id;
      const demo = manifest.demos.find(d => d.id === id);
      if (!demo) throw Error('E_NATIVE_NOT_FOUND');
      return {projectId: demo.id, name: demo.name, created: false, editorUrl: '?project=' + encodeURIComponent(demo.id)};
    }
    if (p.endsWith('/api/projects/import')) {
      const parsed = await readProjectBundle(body.bundleText);
      const id = parsed.project.projectId;
      const importToken = crypto.randomUUID();
      await saveImportedBundle(id, {...parsed, importToken});
      try { localStorage.removeItem('tora.hosted.sandbox.v2:' + id); } catch { /* ignore storage errors */ }
      return {projectId: id, name: parsed.project.creativeBrief?.goal ?? id, editorUrl: '?project=' + encodeURIComponent(id) + '&imported=1'};
    }
    if (p.endsWith('/quick-edit')) {
      const {project: next} = applyQuickEditInMemory(currentProject(), body.edits);
      pushRevision(next);
      persist();
      return {revisionId: revisionIdFor(historyIndex), contentHash: contentHashFor(next), quickEdit: summarizeQuickEdit(next)};
    }
    if (p.endsWith('/history')) {
      if (body.action === 'undo' && historyIndex > 0) historyIndex--;
      else if (body.action === 'redo' && historyIndex < history.length - 1) historyIndex++;
      persist();
      return {project: structuredClone(currentProject()), revisionId: revisionIdFor(historyIndex), contentHash: contentHashFor(currentProject())};
    }
    if (p.endsWith('/variants')) {
      const proj = currentProject();
      if (body.action === 'delete') {
        variantsStore = {...variantsStore, revision: variantsStore.revision + 1, variants: variantsStore.variants.filter(v => v.id !== body.variantId)};
        persist();
        return listVariantsPayload();
      }
      let nextVariant;
      if (body.action === 'upsert') {
        nextVariant = body.variant;
      } else {
        const {action, expectedVariantRevision, ...presetInput} = body;
        void action; void expectedVariantRevision;
        nextVariant = createPresetOverlay(proj, presetInput);
      }
      const nextList = variantsStore.variants.filter(v => v.id !== nextVariant.id);
      nextList.push(nextVariant);
      const candidateStore = {...variantsStore, revision: variantsStore.revision + 1, variants: nextList};
      const checkReport = validateVariantStore(candidateStore, proj, {failOnOrphans: false, failOnIncomplete: true});
      if (!checkReport.valid) throw Error(checkReport.diagnostics[0]?.reason ?? 'E_NATIVE_VARIANT');
      variantsStore = candidateStore;
      persist();
      return {...listVariantsPayload(), variant: nextVariant};
    }
    if (p.endsWith('/review')) {
      if (body.action === 'request') {
        const req = {
          id: body.requestId || crypto.randomUUID(),
          baseline: body.baseline || currentMetadata().expected,
          expected: body.baseline || currentMetadata().expected,
          notes: body.notes || [],
          status: 'waiting',
          createdAt: Date.now(),
        };
        requests = [...requests.filter(r => r.id !== body.replacesRequestId), req];
        persist();
        return req;
      }
      if (body.action === 'discard') {
        requests = requests.map(r => r.id === body.requestId ? {...r, status: 'discarded'} : r);
        persist();
        return currentMetadata();
      }
      return currentMetadata();
    }
    if (p.endsWith('/export')) {
      if (seed.imported || historyIndex > 0 || (body.variantId && body.variantId !== 'base')) {
        throw Error('Your edited playable or variant requires local Tora Studio to package verified ad-network builds. Click "Download editable project (.tora.json)" below and run npx @tora-editor/tora editor locally.');
      }
      if (body.target === 'standalone-browser-draft') return {html: seed.standaloneHtml || seed.exportedHtml};
      if (body.target === 'unity-ads-ua-playable') return {html: seed.unityHtml || seed.exportedHtml};
      if (body.target === 'applovin-growth-playable') return {html: seed.applovinHtml || seed.exportedHtml};
      const artifact = seed.networkArtifacts?.[body.target];
      if (!artifact) throw Error('E_NATIVE_UNSUPPORTED_TARGET');
      return artifact;
    }
    if (p.endsWith('/accept')) {
      accepted = true;
      persist();
      return {accepted: true};
    }
    throw Error('This action requires local Tora Studio. Download your .tora.json and run npx @tora-editor/tora editor.');
  },
};

if (query.get('view') !== 'new' && query.get('project') !== seed.id) {
  query.set('project', seed.id);
  globalThis.history.replaceState(null, '', '?' + query);
}

if (query.get('view') === 'new') {
  const {openLauncher} = await import('./project-launcher.js?v=initial-initial-initial-initial-initial-initial');
  await openLauncher();
} else {
  const {openReview} = await import('./review-editor.js?v=initial-initial-initial-initial-initial-initial');
  await openReview(seed.id, currentMetadata());
}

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
