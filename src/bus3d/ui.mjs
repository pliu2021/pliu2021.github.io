// The same controls serve all three projects, including the static fallback.
const labels = {
  'zh-CN': ['查看 3D 模型', '正在加载模型', '拖动旋转 · 滚轮或双指缩放', '重置视角', '放大', '缩小', '重试', '模型加载失败', '当前无法显示 3D，已切换为静态预览', '查看器加载失败'],
  'zh-Hant': ['查看 3D 模型', '正在載入模型', '拖曳旋轉 · 滾輪或雙指縮放', '重設視角', '放大', '縮小', '重試', '模型載入失敗', '目前無法顯示 3D，已切換為靜態預覽', '檢視器載入失敗'],
  en: ['View 3D model', 'Loading model', 'Drag to rotate · Scroll or pinch to zoom', 'Reset view', 'Zoom in', 'Zoom out', 'Retry', 'Model unavailable', '3D unavailable. Showing a still preview.', 'Viewer unavailable'],
  fr: ['Voir le modèle 3D', 'Chargement du modèle', 'Glissez pour tourner · Molette ou pincement pour zoomer', 'Réinitialiser la vue', 'Zoom avant', 'Zoom arrière', 'Réessayer', 'Modèle indisponible', '3D indisponible. Aperçu statique.', 'Visionneuse indisponible'],
  de: ['3D-Modell ansehen', 'Modell wird geladen', 'Ziehen zum Drehen · Mausrad oder zwei Finger zum Zoomen', 'Ansicht zurücksetzen', 'Vergrößern', 'Verkleinern', 'Erneut versuchen', 'Modell nicht verfügbar', '3D nicht verfügbar. Statische Vorschau.', '3D-Viewer nicht verfügbar'],
  es: ['Ver modelo 3D', 'Cargando modelo', 'Arrastra para girar · Rueda o dos dedos para ampliar', 'Restablecer vista', 'Acercar', 'Alejar', 'Reintentar', 'Modelo no disponible', '3D no disponible. Vista estática.', 'Visor no disponible'],
  it: ['Vedi modello 3D', 'Caricamento del modello', 'Trascina per ruotare · Rotella o due dita per lo zoom', 'Ripristina vista', 'Ingrandisci', 'Riduci', 'Riprova', 'Modello non disponibile', '3D non disponibile. Anteprima statica.', 'Visualizzatore non disponibile'],
  ja: ['3Dモデルを見る', 'モデルを読み込み中', 'ドラッグで回転 · スクロールまたはピンチで拡大縮小', '視点をリセット', '拡大', '縮小', '再試行', 'モデルを読み込めません', '3D表示を利用できないため、静止画を表示しています', 'ビューアーを読み込めません'],
  sv: ['Visa 3D-modell', 'Läser in modell', 'Dra för att rotera · Skrolla eller nyp för att zooma', 'Återställ vy', 'Zooma in', 'Zooma ut', 'Försök igen', 'Modellen är inte tillgänglig', '3D är inte tillgängligt. Visar en stillbild.', 'Visaren är inte tillgänglig']
};

export function viewerLabels(lang) {
  const [view, loading, hint, reset, zoomIn, zoomOut, retry, renderError, webglError, moduleError] = labels[lang];
  return { view, loading, hint, reset, zoomIn, zoomOut, retry, renderError, webglError, moduleError };
}
