const labels={
 'zh-CN':['三维感知','车身','感知','前视','俯视','侧视','重置视角','拖动旋转 · 滚轮或双指缩放','摄像头','雷达','鱼眼','正在加载三维车辆…','当前设备无法显示三维模型'],
 'zh-Hant':['三維感知','車身','感知','前視','俯視','側視','重設視角','拖曳旋轉 · 滾輪或雙指縮放','攝影機','雷達','魚眼','正在載入三維車輛…','目前裝置無法顯示三維模型'],
 en:['3D perception','Studio','Perception','Front','Top','Side','Reset view','Drag to orbit · Scroll or pinch to zoom','Camera','Radar','Fisheye','Loading the 3D vehicle…','3D is unavailable on this device'],
 fr:['Perception 3D','Studio','Perception','Avant','Dessus','Côté','Réinitialiser la vue','Glisser pour tourner · Défiler ou pincer pour zoomer','Caméra','Radar','Fisheye','Chargement du véhicule 3D…','La 3D est indisponible sur cet appareil'],
 de:['3D-Wahrnehmung','Studio','Wahrnehmung','Vorne','Oben','Seite','Ansicht zurücksetzen','Ziehen zum Drehen · Scrollen oder aufziehen zum Zoomen','Kamera','Radar','Fisheye','3D-Fahrzeug wird geladen…','3D ist auf diesem Gerät nicht verfügbar'],
 es:['Percepción 3D','Estudio','Percepción','Frente','Superior','Lateral','Restablecer vista','Arrastra para girar · Desplaza o pellizca para ampliar','Cámara','Radar','Ojo de pez','Cargando vehículo 3D…','3D no disponible en este dispositivo'],
 it:['Percezione 3D','Studio','Percezione','Fronte','Alto','Lato','Ripristina vista','Trascina per ruotare · Scorri o pizzica per ingrandire','Telecamera','Radar','Fisheye','Caricamento del veicolo 3D…','3D non disponibile su questo dispositivo'],
 ja:['3D認識','スタジオ','認識','正面','上面','側面','視点をリセット','ドラッグで回転 · スクロール・ピンチで拡大','カメラ','レーダー','魚眼','3D車両を読み込み中…','この端末では3Dを表示できません'],
 sv:['3D-perception','Studio','Perception','Fram','Ovan','Sida','Återställ vy','Dra för att rotera · Skrolla eller nyp för att zooma','Kamera','Radar','Fisheye','Läser in 3D-fordon…','3D är inte tillgängligt på enheten']
};
const rearLabels={"zh-CN": "后视", "zh-Hant": "後視", "en": "Rear", "fr": "Arrière", "de": "Hinten", "es": "Trasera", "it": "Retro", "ja": "背面", "sv": "Bak"};
const disclosureLabels={
 'zh-CN':['展开 3D 演示','收起演示'],
 'zh-Hant':['展開 3D 展示','收起展示'],
 en:['Explore in 3D','Close demonstration'],
 fr:['Explorer en 3D','Fermer la démonstration'],
 de:['In 3D erkunden','Demonstration schließen'],
 es:['Explorar en 3D','Cerrar demostración'],
 it:['Esplora in 3D','Chiudi dimostrazione'],
 ja:['3Dで見る','デモを閉じる'],
 sv:['Utforska i 3D','Stäng demonstrationen']
};
export function renderADAS3D(lang,asset,escape){
 const [title,studio,perception,front,top,side,reset,hint,camera,radar,lateral,loading,failed]=labels[lang]??labels.en;
 const e=escape;const rear=rearLabels[lang]??rearLabels.en;
 const [openLabel,closeLabel]=disclosureLabels[lang]??disclosureLabels.en;
 return `<details class="adas3d-disclosure" data-adas-disclosure data-viewer="${asset('adas3d/viewer.js')}">
      <summary class="wrap adas3d-disclosure-summary">
        <span class="adas3d-disclosure-icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><path d="m12 2.8 8.5 4.8v9L12 21.3l-8.5-4.7v-9L12 2.8Z"/><path d="m3.5 7.6 8.5 4.9 8.5-4.9M12 12.5v8.8"/></svg></span>
        <span class="adas3d-disclosure-title"><strong>BMW M4 Competition</strong><small>${e(title)}</small></span>
        <span class="adas3d-disclosure-action"><span class="adas3d-open-label">${e(openLabel)}</span><span class="adas3d-close-label">${e(closeLabel)}</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></span>
      </summary>
      <noscript><p class="wrap">${e(failed)}</p></noscript>
      <template data-adas-template>
      <section class="adas3d" aria-labelledby="adas3d-title" data-adas3d data-model="${asset('adas3d/vehicle.glb')}" data-state="loading" data-mode="studio">
      <div class="wrap adas3d-heading">
        <h2 id="adas3d-title"><span>BMW M4 COMPETITION</span>${e(title)}</h2>
        <div class="adas3d-switch" role="group" aria-label="${e(title)}">
          <button type="button" data-adas-mode="studio" aria-pressed="true">${e(studio)}</button>
          <button type="button" data-adas-mode="perception" aria-pressed="false">${e(perception)}</button>
        </div>
      </div>
      <div class="adas3d-shell">
        <div class="adas3d-stage">
          <img class="adas3d-poster" src="${asset('adas3d/poster.webp')}" width="1200" height="704" alt="">
          <canvas tabindex="0" role="img" aria-label="${e(title)}" aria-describedby="adas3d-hint"></canvas>
          <div class="adas3d-reticle" aria-hidden="true"><span>+</span><span>+</span><span>+</span><span>+</span></div>
          <p class="adas3d-loading" role="status">${e(loading)}</p>
          <p class="adas3d-error" role="status">${e(failed)}</p>
          <div class="adas3d-legend" role="group" aria-label="${e(perception)}"><button type="button" data-adas-sensor-type="camera" aria-pressed="true"><i></i>${e(camera)} ×3</button><button type="button" data-adas-sensor-type="radar" aria-pressed="true"><i></i>${e(radar)} ×5</button><button type="button" data-adas-sensor-type="fisheye" aria-pressed="true"><i></i>${e(lateral)} ×4</button></div>
        </div>
        <div class="wrap adas3d-foot">
          <p id="adas3d-hint">${e(hint)}</p>
          <div class="adas3d-views" role="group" aria-label="${e(reset)}">
            <button type="button" data-adas-view="front">${e(front)}</button><button type="button" data-adas-view="rear">${e(rear)}</button><button type="button" data-adas-view="top">${e(top)}</button><button type="button" data-adas-view="side">${e(side)}</button>
            <button type="button" data-adas-reset aria-label="${e(reset)}" title="${e(reset)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="18" height="18" aria-hidden="true"><path d="M3 11a9 9 0 1 1 3 7M3 4v7h7"/></svg></button>
          </div>
        </div>
        <div class="wrap adas3d-credit"><a href="https://sketchfab.com/3d-models/bmw-m4-competition-m-package-5c0a2dafb1ad408d9fc9eeef9aee531b" target="_blank" rel="noopener noreferrer">3D: SRT Performance™</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a> · ${lang.startsWith('zh')?'感知布局示意':'Sensor-layout demonstration'}</div>
      </div>
    </section>
      </template>
    </details>`;
}
