const labels={
 'zh-CN':['三维感知','车身','感知','前视','俯视','侧视','重置视角','拖动旋转 · 滚轮或双指缩放','摄像头','雷达','侧向感知','正在加载三维车辆…','当前设备无法显示三维模型'],
 'zh-Hant':['三維感知','車身','感知','前視','俯視','側視','重設視角','拖曳旋轉 · 滾輪或雙指縮放','攝影機','雷達','側向感知','正在載入三維車輛…','目前裝置無法顯示三維模型'],
 en:['3D perception','Studio','Perception','Front','Top','Side','Reset view','Drag to orbit · Scroll or pinch to zoom','Camera','Radar','Side sensing','Loading the 3D vehicle…','3D is unavailable on this device'],
 fr:['Perception 3D','Studio','Perception','Avant','Dessus','Côté','Réinitialiser la vue','Glisser pour tourner · Défiler ou pincer pour zoomer','Caméra','Radar','Perception latérale','Chargement du véhicule 3D…','La 3D est indisponible sur cet appareil'],
 de:['3D-Wahrnehmung','Studio','Wahrnehmung','Vorne','Oben','Seite','Ansicht zurücksetzen','Ziehen zum Drehen · Scrollen oder aufziehen zum Zoomen','Kamera','Radar','Seitenerfassung','3D-Fahrzeug wird geladen…','3D ist auf diesem Gerät nicht verfügbar'],
 es:['Percepción 3D','Estudio','Percepción','Frente','Superior','Lateral','Restablecer vista','Arrastra para girar · Desplaza o pellizca para ampliar','Cámara','Radar','Sensores laterales','Cargando vehículo 3D…','3D no disponible en este dispositivo'],
 it:['Percezione 3D','Studio','Percezione','Fronte','Alto','Lato','Ripristina vista','Trascina per ruotare · Scorri o pizzica per ingrandire','Telecamera','Radar','Sensori laterali','Caricamento del veicolo 3D…','3D non disponibile su questo dispositivo'],
 ja:['3D認識','スタジオ','認識','正面','上面','側面','視点をリセット','ドラッグで回転 · スクロール・ピンチで拡大','カメラ','レーダー','側方認識','3D車両を読み込み中…','この端末では3Dを表示できません'],
 sv:['3D-perception','Studio','Perception','Fram','Ovan','Sida','Återställ vy','Dra för att rotera · Skrolla eller nyp för att zooma','Kamera','Radar','Sidosensorer','Läser in 3D-fordon…','3D är inte tillgängligt på enheten']
};
export function renderADAS3D(lang,asset,escape){
 const [title,studio,perception,front,top,side,reset,hint,camera,radar,lateral,loading,failed]=labels[lang]??labels.en;
 const e=escape;
 return `<section class="adas3d" aria-labelledby="adas3d-title" data-adas3d data-model="${asset('adas3d/vehicle.glb')}" data-state="loading" data-mode="studio">
      <div class="wrap adas3d-heading">
        <h2 id="adas3d-title"><span>ADAS / 3D</span>${e(title)}</h2>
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
          <div class="adas3d-legend" aria-hidden="true"><span><i></i>${e(camera)}</span><span><i></i>${e(radar)}</span><span><i></i>${e(lateral)}</span></div>
        </div>
        <div class="wrap adas3d-foot">
          <p id="adas3d-hint">${e(hint)}</p>
          <div class="adas3d-views" role="group" aria-label="${e(reset)}">
            <button type="button" data-adas-view="front">${e(front)}</button><button type="button" data-adas-view="top">${e(top)}</button><button type="button" data-adas-view="side">${e(side)}</button>
            <button type="button" data-adas-reset aria-label="${e(reset)}" title="${e(reset)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="18" height="18" aria-hidden="true"><path d="M3 11a9 9 0 1 1 3 7M3 4v7h7"/></svg></button>
          </div>
        </div>
      </div>
    </section>`;
}
