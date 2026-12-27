const labels={
 'zh-CN':['三维感知','车身','感知','前视','俯视','侧视','重置视角','摄像头','雷达','鱼眼','正在加载三维车辆…','当前设备无法显示三维模型'],
 'zh-Hant':['三維感知','車身','感知','前視','俯視','側視','重設視角','攝影機','雷達','魚眼','正在載入三維車輛…','目前裝置無法顯示三維模型'],
 en:['3D perception','Studio','Perception','Front','Top','Side','Reset view','Camera','Radar','Fisheye','Loading the 3D vehicle…','3D is unavailable on this device'],
 fr:['Perception 3D','Studio','Perception','Avant','Dessus','Côté','Réinitialiser la vue','Caméra','Radar','Fisheye','Chargement du véhicule 3D…','La 3D est indisponible sur cet appareil'],
 de:['3D-Wahrnehmung','Studio','Wahrnehmung','Vorne','Oben','Seite','Ansicht zurücksetzen','Kamera','Radar','Fisheye','3D-Fahrzeug wird geladen…','3D ist auf diesem Gerät nicht verfügbar'],
 es:['Percepción 3D','Estudio','Percepción','Frente','Superior','Lateral','Restablecer vista','Cámara','Radar','Ojo de pez','Cargando vehículo 3D…','3D no disponible en este dispositivo'],
 it:['Percezione 3D','Studio','Percezione','Fronte','Alto','Lato','Ripristina vista','Telecamera','Radar','Fisheye','Caricamento del veicolo 3D…','3D non disponibile su questo dispositivo'],
 ja:['3D認識','スタジオ','認識','正面','上面','側面','視点をリセット','カメラ','レーダー','魚眼','3D車両を読み込み中…','この端末では3Dを表示できません'],
 sv:['3D-perception','Studio','Perception','Fram','Ovan','Sida','Återställ vy','Kamera','Radar','Fisheye','Läser in 3D-fordon…','3D är inte tillgängligt på enheten']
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
export const licenseLabels={'zh-CN':'许可','zh-Hant':'許可',en:'Licenses',fr:'Licences',de:'Lizenzen',es:'Licencias',it:'Licenze',ja:'ライセンス',sv:'Licenser'};
export function renderADAS3DTrigger(lang,escape){
 const [openLabel]=disclosureLabels[lang]??disclosureLabels.en;
 return `<button type="button" class="adas3d-trigger" data-adas-open aria-haspopup="dialog" aria-controls="adas3d-dialog" aria-expanded="false">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="m12 2.8 8.5 4.8v9L12 21.3l-8.5-4.7v-9L12 2.8Z"/><path d="m3.5 7.6 8.5 4.9 8.5-4.9M12 12.5v8.8"/></svg>
      <span>${escape(openLabel)}</span></button>`;
}
export function renderADAS3D(lang,asset,escape){
 const [title,studio,perception,front,top,side,reset,camera,radar,lateral,loading,failed]=labels[lang]??labels.en;
 const e=escape;const rear=rearLabels[lang]??rearLabels.en;
 const [,closeLabel]=disclosureLabels[lang]??disclosureLabels.en;
 return `<dialog id="adas3d-dialog" class="adas3d-dialog" data-adas-dialog data-viewer="${asset('adas3d/viewer.js')}" aria-label="${e(title)}">
      <button type="button" data-adas-close class="adas3d-dialog-close" aria-label="${e(closeLabel)}" title="${e(closeLabel)}" autofocus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" width="21" height="21" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
      <template data-adas-template>
      <section class="adas3d" aria-label="${e(title)}" data-adas3d data-model="${asset('adas3d/vehicle.glb')}" data-state="loading" data-mode="studio">
      <div class="wrap adas3d-heading">
        <div class="adas3d-switch" role="group" aria-label="${e(title)}">
          <button type="button" data-adas-mode="studio" aria-pressed="true">${e(studio)}</button>
          <button type="button" data-adas-mode="perception" aria-pressed="false">${e(perception)}</button>
        </div>
      </div>
      <div class="adas3d-shell">
        <div class="adas3d-stage">
          <img class="adas3d-poster" src="${asset('adas3d/poster.webp')}" width="1200" height="704" alt="">
          <canvas tabindex="0" role="img" aria-label="${e(title)}"></canvas>
          <div class="adas3d-reticle" aria-hidden="true"><span>+</span><span>+</span><span>+</span><span>+</span></div>
          <p class="adas3d-loading" role="status">${e(loading)}</p>
          <p class="adas3d-error" role="status">${e(failed)}</p>
          <div class="adas3d-legend" role="group" aria-label="${e(perception)}"><button type="button" data-adas-sensor-type="camera" aria-pressed="true"><i></i>${e(camera)} ×3</button><button type="button" data-adas-sensor-type="radar" aria-pressed="true"><i></i>${e(radar)} ×5</button><button type="button" data-adas-sensor-type="fisheye" aria-pressed="true"><i></i>${e(lateral)} ×4</button></div>
        </div>
        <div class="wrap adas3d-foot">
          <div class="adas3d-views" role="group" aria-label="${e(reset)}">
            <button type="button" data-adas-view="front">${e(front)}</button><button type="button" data-adas-view="rear">${e(rear)}</button><button type="button" data-adas-view="top">${e(top)}</button><button type="button" data-adas-view="side">${e(side)}</button>
            <button type="button" data-adas-reset aria-label="${e(reset)}" title="${e(reset)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="18" height="18" aria-hidden="true"><path d="M3 11a9 9 0 1 1 3 7M3 4v7h7"/></svg></button>
          </div>
        </div>
      </div>
    </section>
      </template>
    </dialog>`;
}
