/* Animación del logo gK1wi (graffiti) — compartida por todas las páginas. Requiere #brand, #gkLogoWrap y #gkLogo */
(() => {
  const KIWI_PATH = {"BW":700.0,"BH":270.4032258064516,"pieces":[{"name":"K","bbox":[8.5,217.5,30.0,260.5],"strokes":[[[44.2,60.9,11.4],[42.1,64.3,14.4],[40.2,67.9,17.2],[38.6,71.6,19.4],[37.0,75.3,21.1],[35.7,79.1,22.8],[34.7,83.0,23.8],[34.1,87.0,24.9],[33.8,91.0,25.0],[34.0,95.1,25.5],[34.4,99.1,25.1],[34.5,103.1,25.2],[35.0,107.1,25.3],[35.0,111.1,25.2],[35.5,115.1,25.5],[36.0,119.1,25.5],[36.4,123.2,25.6],[36.9,127.1,25.9],[38.8,130.7,27.4],[41.3,133.8,29.5],[44.4,136.4,32.3],[47.6,138.9,35.2],[50.8,141.3,37.2],[54.0,143.7,38.5],[57.3,146.1,40.0],[60.5,148.6,41.7],[63.8,150.9,43.6],[67.0,153.3,45.8],[70.8,154.5,47.0],[74.8,154.5,47.3],[78.8,154.5,47.9],[82.9,154.5,48.9],[86.9,154.5,50.1],[90.9,154.5,51.5],[95.0,154.5,53.2],[99.0,154.5,54.0],[103.0,154.4,50.1],[106.1,151.9,48.0],[109.0,149.0,46.5],[110.9,145.6,46.4],[111.5,141.6,48.1],[111.8,137.6,50.3],[112.1,133.6,48.8],[113.0,129.7,47.5],[115.1,126.2,47.8],[117.1,122.7,48.4],[119.1,119.2,49.3],[121.2,115.8,50.6],[123.2,112.3,51.9],[125.3,108.8,53.3],[127.4,105.4,54.7],[129.5,101.9,56.0],[131.6,98.5,57.1],[133.8,95.1,58.3],[136.1,91.8,59.3],[138.5,88.5,57.8],[141.0,85.4,54.9],[143.6,82.4,51.9],[146.5,79.5,49.2],[149.4,76.8,46.8],[152.5,74.2,44.2],[156.0,72.1,42.2],[159.8,70.8,41.3],[163.6,69.5,40.0],[167.4,68.2,38.6],[171.3,67.1,37.2],[175.1,65.8,35.6],[179.0,64.7,34.0],[182.9,63.5,32.1],[186.7,62.4,29.2],[190.6,61.2,26.0]],[[104.4,154.9,48.6],[107.2,157.8,45.2],[109.2,161.4,42.5],[110.0,165.3,41.2],[110.0,169.3,41.0],[110.1,173.4,40.9],[110.5,177.4,41.0],[110.6,181.5,41.8],[111.0,185.5,42.5],[111.5,189.5,43.6],[112.1,193.5,44.1],[112.7,197.5,43.8],[113.3,201.5,43.9],[114.0,205.5,44.5],[115.6,209.2,46.0],[117.8,212.6,47.0],[120.3,215.8,44.2],[123.2,218.6,41.5],[126.3,221.2,39.0],[129.5,223.7,36.8],[132.8,226.0,34.5],[136.4,227.8,32.3],[140.2,229.4,30.6],[143.8,231.1,28.7],[147.5,232.7,26.8],[151.2,234.5,24.6],[154.8,236.2,22.2],[158.6,237.8,18.8]],[[64.6,240.9,3.4],[60.8,239.3,5.2],[57.3,237.3,7.2],[54.0,235.0,9.7],[51.2,232.1,12.4],[48.9,228.8,14.3],[47.3,225.1,15.0],[46.2,221.2,15.5],[45.6,217.2,15.9],[45.0,213.1,16.0],[44.5,209.1,16.6],[43.9,205.1,17.1],[43.4,201.1,17.7],[42.9,197.1,19.0],[42.5,193.0,21.0],[42.0,189.0,22.1],[41.5,185.0,22.3],[42.1,181.0,23.6],[44.6,177.9,26.6],[47.5,175.0,29.9],[50.4,172.1,31.8],[53.2,169.3,33.5],[56.1,166.4,35.7],[59.0,163.5,38.1],[61.8,160.7,40.8],[64.7,157.8,43.7],[67.6,154.9,46.6]],[[48.9,228.8,14.3],[44.6,231.7,12.0],[40.3,234.6,7.6],[36.0,237.5,5.0]],[[38.6,71.6,19.4],[34.7,69.8,18.7],[30.9,68.1,16.2],[27.0,66.3,13.3],[23.2,64.5,10.0],[19.4,62.8,6.1],[15.5,61.0,5.0]]]},{"name":"1","bbox":[231.5,351.0,29.5,258.5],"strokes":[[[259.7,80.1,23.5],[260.9,76.2,26.8],[262.4,72.5,29.6],[265.5,70.0,31.1],[269.4,69.2,30.3],[273.4,68.4,29.3],[277.4,67.7,28.7],[281.4,67.2,28.5],[285.4,66.6,28.9],[289.4,66.1,29.6],[293.4,65.7,30.6],[297.4,65.4,31.8],[301.4,65.0,33.4],[305.5,64.6,34.0],[309.5,64.5,34.2],[313.4,65.7,35.6],[316.6,68.0,32.9],[319.2,71.1,30.6],[321.1,74.6,28.9],[321.5,78.6,28.9],[322.0,82.7,28.5],[322.0,86.7,28.6],[322.5,90.7,28.5],[322.5,94.7,27.6],[322.5,98.8,27.1],[323.0,102.8,27.5],[322.5,106.8,27.5],[322.5,110.8,28.5],[322.5,114.9,28.3],[322.5,118.9,28.0],[322.3,123.0,28.2],[322.0,127.0,28.5],[320.8,130.8,29.3],[318.7,134.3,31.3],[316.5,137.6,33.4],[316.0,141.6,33.5],[316.0,145.7,33.3],[316.0,149.7,33.0],[316.0,153.7,32.7],[316.0,157.8,32.5],[316.0,161.8,32.0],[316.0,165.9,31.6],[316.0,169.9,31.1],[316.0,174.0,30.6],[316.0,178.0,30.2],[316.0,182.1,29.8],[315.9,186.1,29.2],[315.9,190.1,28.7],[315.6,194.1,28.1],[315.5,198.2,27.5],[315.5,202.2,27.0],[315.5,206.3,26.6],[315.2,210.3,25.8],[315.0,214.3,25.1],[315.0,218.3,24.6],[314.5,222.4,23.7],[314.2,226.4,22.9],[313.5,230.4,21.8],[312.6,234.3,20.3],[311.2,238.1,18.4]],[[315.6,137.8,34.1],[312.1,135.3,31.1],[308.7,132.6,28.0],[305.2,130.1,24.8],[301.8,127.4,21.8],[298.4,124.8,18.6],[294.9,122.2,15.5],[291.6,119.4,12.6],[288.3,116.7,9.4],[284.7,114.3,6.2],[281.4,111.4,3.4]],[[311.2,238.1,18.4],[308.8,242.1,15.3],[306.3,246.1,12.1],[303.9,250.1,7.9],[301.4,254.1,5.0]],[[262.4,72.5,29.6],[259.2,70.1,27.1],[256.0,67.7,24.5],[252.8,65.3,21.6],[249.6,62.9,18.6],[246.3,60.6,15.3],[243.1,58.2,11.7],[239.9,55.8,7.9],[236.7,53.4,5.0]],[[316.6,68.0,32.9],[318.9,64.4,30.2],[321.3,60.8,27.4],[323.6,57.2,24.6],[325.9,53.6,21.7],[328.2,50.0,18.7],[330.6,46.4,15.6],[332.9,42.8,12.0],[335.2,39.2,7.9],[337.5,35.7,5.0]],[[259.7,80.1,23.5],[257.0,83.1,20.8],[254.3,86.0,17.0],[251.6,89.0,13.3],[248.9,92.0,9.5],[246.2,95.0,5.6],[243.5,98.0,5.0]]]},{"name":"W","bbox":[360.0,582.5,27.5,256.5],"strokes":[[[455.9,67.4,39.6],[454.3,71.1,43.1],[452.5,74.7,45.6],[450.7,78.3,48.0],[449.0,82.0,50.0],[447.2,85.6,52.4],[445.5,89.2,54.4],[443.7,92.8,56.6],[441.1,95.8,59.7],[438.2,98.7,62.8],[435.4,101.6,65.9],[432.6,104.4,69.1],[429.8,107.4,68.5],[427.1,110.4,65.5],[424.3,113.2,62.4],[423.1,117.0,60.9],[422.5,121.0,60.0],[422.5,125.0,59.5],[423.0,129.0,59.6],[423.5,133.0,59.7],[424.0,137.0,59.7],[424.5,141.0,59.6],[425.1,145.0,57.7],[425.7,149.0,55.3],[426.3,152.9,53.0],[426.9,156.9,50.9],[427.6,160.9,49.0],[428.3,164.9,47.3],[429.1,168.8,45.8],[429.8,172.8,44.8],[430.6,176.7,44.0],[431.4,180.6,43.4],[432.3,184.6,43.1],[433.3,188.5,43.1],[434.3,192.4,43.4],[435.4,196.2,44.1],[436.5,200.1,45.0],[437.6,204.0,46.3],[439.1,207.7,47.3],[441.1,211.1,44.3],[444.5,213.3,42.5],[448.4,214.2,41.9],[452.1,212.7,42.4],[455.8,211.1,39.0],[459.5,209.4,35.7],[463.1,207.6,32.5],[466.8,206.0,29.4],[470.4,204.2,26.5],[474.0,202.5,23.9],[477.9,201.7,22.3],[482.0,201.5,22.0],[486.0,201.5,22.3],[490.0,201.5,23.2],[494.1,201.5,23.1],[498.1,201.5,22.5],[502.1,201.5,22.5],[506.1,201.2,22.9],[509.9,199.8,25.0],[513.6,198.2,27.6],[517.3,196.8,29.7],[521.3,196.5,28.2],[525.4,196.5,27.3],[529.4,196.6,27.1],[533.2,195.9,26.4],[536.7,193.8,24.6],[540.1,191.7,23.3],[543.5,189.6,22.6],[546.9,187.4,21.7],[549.7,184.6,19.7],[550.5,180.6,19.8],[550.9,176.6,18.6],[551.3,172.6,17.7],[551.7,168.6,17.7],[552.0,164.6,18.1],[552.5,160.6,19.4],[553.0,156.6,21.1],[553.3,152.6,22.3],[553.5,148.6,22.8],[553.5,144.6,23.5],[553.5,140.5,24.1],[553.0,136.5,25.1],[552.9,132.5,25.7],[552.5,128.5,26.6],[552.1,124.5,27.4],[551.9,120.5,28.1],[551.5,116.5,28.9],[551.0,112.5,29.6],[550.5,108.5,30.5],[550.1,104.5,31.4],[549.5,100.5,32.2],[549.0,96.5,33.0],[548.0,92.7,34.0],[546.0,89.2,32.0],[544.3,85.6,30.2],[542.3,82.1,27.8],[540.0,78.8,25.5],[537.7,75.5,23.2],[535.4,72.2,20.9],[533.1,68.9,18.6],[530.8,65.6,16.3],[528.5,62.2,13.6],[526.1,59.0,11.1],[524.2,55.4,9.2]],[[510.5,133.4,1.1],[510.5,137.5,2.7],[510.5,141.7,4.2],[510.5,145.8,5.8],[510.5,149.9,7.2],[510.3,154.0,8.8],[510.0,158.1,10.6],[510.0,162.2,12.0],[509.5,166.3,13.7],[509.2,170.4,15.1],[509.0,174.5,17.0],[508.4,178.5,19.6],[508.0,182.6,21.9],[508.8,186.6,24.7],[510.8,190.2,26.6],[513.7,193.2,27.8],[516.6,196.1,29.3]],[[529.4,196.6,27.1],[529.2,200.6,31.1],[529.0,204.6,31.0],[528.7,208.7,28.2],[528.5,212.7,25.7],[528.3,216.7,23.7],[528.1,220.8,22.2],[527.8,224.8,21.4],[527.6,228.8,20.8],[527.4,232.8,18.5],[527.2,236.9,14.8],[527.0,240.9,11.0],[526.7,244.9,7.2],[526.5,249.0,5.0]],[[542.3,82.1,27.8],[545.8,79.8,29.3],[549.3,77.5,26.3],[552.7,75.2,23.3],[556.2,72.9,20.4],[559.7,70.6,17.4],[563.2,68.3,14.4],[566.7,66.0,11.5],[570.2,63.7,8.0],[573.7,61.4,5.0]],[[424.3,113.2,62.4],[420.9,110.6,59.4],[417.6,108.0,56.2],[414.3,105.4,53.2],[411.0,102.8,50.0],[407.7,100.2,46.9],[404.4,97.7,43.8],[401.0,95.0,40.5],[397.7,92.5,37.4],[394.4,89.9,34.4],[391.1,87.3,31.1],[387.7,84.7,27.8],[384.4,82.1,24.6],[381.1,79.5,21.6],[377.8,76.9,18.2],[374.5,74.3,14.5],[371.1,71.7,11.0],[367.8,69.1,6.8],[364.5,66.5,5.0]],[[524.2,55.4,9.2],[521.4,51.7,6.4],[518.5,48.0,5.0]],[[518.5,48.0,5.0],[514.9,46.2,5.0],[511.3,44.3,5.0],[507.7,42.5,5.0],[504.1,40.7,5.0],[500.4,38.8,5.0],[496.8,37.0,5.0],[493.2,35.2,5.0],[489.6,33.3,5.0],[486.0,31.5,5.0]],[[526.5,249.0,5.0],[521.8,249.2,5.0],[517.2,249.3,5.0],[512.5,249.5,5.0]],[[512.5,249.5,5.0],[511.5,250.5,5.0]]]},{"name":"i","bbox":[597.5,692.0,123.0,262.5],"strokes":[[[652.6,162.9,38.9],[650.7,166.6,41.0],[648.9,170.4,43.1],[647.6,174.3,44.4],[647.5,178.5,44.5],[647.8,182.6,44.2],[648.0,186.8,44.0],[648.0,190.9,43.8],[648.0,195.1,43.5],[648.0,199.3,43.5],[648.0,203.5,43.5],[648.0,207.6,43.1],[648.2,211.8,42.7],[648.6,215.9,42.0],[649.0,220.1,41.2]],[[649.0,220.1,41.2],[651.8,223.1,38.2],[654.6,226.1,35.0],[657.4,229.1,31.9],[660.2,232.1,28.6],[663.0,235.1,25.2],[665.9,238.1,21.8],[668.7,241.1,18.2],[671.5,244.1,14.7],[674.3,247.1,11.0],[677.1,250.2,7.2],[679.9,253.2,5.0]],[[652.6,162.9,38.9],[648.9,161.0,37.6],[645.2,159.1,35.6],[641.5,157.2,33.3],[637.7,155.3,31.0],[634.0,153.4,28.7],[630.3,151.6,26.4],[626.5,149.7,24.1],[622.8,147.8,21.6],[619.1,145.9,19.0],[615.3,144.0,16.0],[611.6,142.1,12.2],[607.9,140.2,8.2],[604.1,138.3,5.0]],[[652.6,162.9,38.9],[655.6,159.8,35.9],[658.5,156.7,33.0],[661.4,153.5,30.1],[664.3,150.4,27.2],[667.2,147.2,24.2],[670.2,144.1,20.9],[673.1,140.9,17.9],[676.0,137.8,14.7],[678.9,134.7,11.4],[681.9,131.5,7.9],[684.8,128.4,5.0]],[[649.0,220.1,41.2],[645.9,222.9,39.5],[642.7,225.8,36.3],[639.6,228.6,32.6],[636.5,231.5,29.1],[633.3,234.4,25.5],[630.2,237.2,21.9],[627.0,240.1,18.3],[623.9,242.9,14.3],[620.8,245.8,10.1],[617.6,248.6,5.9],[614.5,251.5,5.0]]]},{"name":"hoja","bbox":[591.5,692.0,9.0,114.0],"strokes":[[[595.4,87.5,3.9],[599.5,87.7,5.6],[603.6,88.1,7.0],[607.7,88.5,8.0],[611.8,88.5,8.5],[615.8,89.0,9.8],[619.9,89.0,10.6],[623.8,88.1,12.6],[626.8,85.2,14.5],[629.7,82.3,16.4],[632.6,79.4,19.1]],[[640.6,81.9,23.9],[637.7,84.8,20.7],[634.9,87.8,17.7],[632.5,91.1,14.8],[629.6,93.9,12.4],[627.1,97.1,8.9],[625.0,100.7,6.6],[622.6,103.9,5.4],[618.9,105.6,3.9],[614.9,106.5,2.9]],[[644.7,81.9,22.7],[647.7,85.2,18.9],[650.8,88.3,15.7],[654.0,91.5,13.1],[657.1,94.6,9.4],[659.9,98.0,7.1],[663.3,100.7,5.3],[667.7,101.1,4.1],[672.1,101.9,2.3]],[[686.6,79.7,4.2],[682.3,80.4,5.6],[678.2,81.4,6.9],[674.0,82.3,7.8],[669.8,83.2,8.2],[665.6,83.8,9.2],[661.4,84.5,11.6],[657.3,83.8,13.8],[654.3,80.8,14.9],[651.2,77.7,17.0],[647.4,76.4,19.8]],[[649.9,75.6,18.1],[653.0,72.5,15.2],[656.1,69.4,13.0],[659.3,66.3,12.0],[662.5,63.3,11.9],[665.4,60.1,11.3],[668.5,56.9,10.1],[671.5,53.7,8.5],[674.4,50.4,6.5],[677.1,46.9,4.3]],[[635.0,11.4,2.5],[635.4,15.5,4.9],[635.5,19.6,6.5],[635.9,23.7,8.1],[636.0,27.8,9.1],[636.5,31.9,10.2],[636.5,36.0,10.6],[636.9,40.1,11.4],[637.5,44.1,11.9],[638.0,48.2,12.0],[638.5,52.3,12.1],[638.5,56.4,11.6],[639.0,60.5,12.1],[639.0,64.6,13.2],[639.3,68.7,15.6],[641.9,71.8,17.7],[644.8,74.8,19.0],[646.8,78.1,21.4],[644.1,81.1,23.6],[640.3,80.6,25.1],[636.6,79.0,22.2],[632.7,78.2,19.2],[629.8,75.3,16.5],[626.9,72.4,13.4],[623.9,69.6,11.1],[620.0,68.3,11.5],[616.4,66.3,11.7],[613.2,63.8,11.1],[610.0,61.2,9.8],[606.8,58.7,8.3],[603.7,55.9,6.4],[600.4,53.4,4.4]],[[682.3,80.4,5.6],[686.1,82.4,5.0]],[[599.5,87.7,5.6],[595.5,88.3,5.0]],[[677.1,46.9,5.0],[674.2,49.8,6.4],[671.3,52.7,8.0],[668.4,55.6,9.2],[665.4,58.6,10.3],[662.5,61.5,10.8],[659.6,64.4,11.0],[656.7,67.3,11.5],[653.8,70.2,13.4],[650.9,73.1,16.1],[648.0,76.0,19.3],[645.1,78.9,22.8],[642.2,81.8,23.5],[639.3,84.7,21.0],[636.4,87.6,17.9],[633.5,90.5,15.2],[630.6,93.4,13.2],[627.7,96.3,9.7],[624.8,99.2,6.3],[621.9,102.2,5.0]],[[600.4,53.4,5.0],[599.0,53.7,5.0]],[[659.9,98.0,7.1],[656.6,100.6,5.0],[653.3,103.2,5.0],[650.0,105.8,5.0],[646.8,108.4,5.0],[643.5,111.0,5.0]],[[635.0,11.4,5.0],[635.5,13.0,5.0]],[[614.9,106.5,5.0],[615.5,106.5,5.0]],[[672.1,101.9,5.0],[671.0,101.5,5.0]],[[686.6,79.7,5.0],[688.5,79.5,5.0]],[[672.1,101.9,5.0],[672.0,101.5,5.0]],[[599.0,53.7,5.0],[598.0,51.5,5.0]],[[614.9,106.5,5.0],[614.0,106.5,5.0]]]}]};
  function KiwiGraffiti(o) {
    const D = KIWI_PATH, BW = D.BW, BH = D.BH, S = Math.max(2, window.devicePixelRatio || 1), DT = 1 / 240;
    const U = o.width / BW, K = U * S;
    const START = o.start, DUR = o.dur, SHAKE = o.shake || 0, EXIT = 0.35;
    const INWARD = !!o.inward;
    const SETTLE = 0.3;                                                  // asentado final de la pintura                                           // lata espejada, del lado de adentro
    const CS = Math.max(0.9, (o.canMinPx || 0) / (150 * U));             // escala de la lata (unidades por unidad del svg)
    const PAD = 160;                                                     // margen del canvas del chorro (unidades)
    const c01 = x => Math.min(1, Math.max(0, x));
    const ss = (a, b, x) => { const t = c01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
    const lerp = (a, b, t) => a + (b - a) * t;
    const wrap = o.wrap, logo = o.logo;

    // ---------------------------------------------------------------- linea de tiempo
    // muestras cada 1/240 s: posicion del punto de pintura, radio, si rocia, pieza
    const TL = { t: [], x: [], y: [], r: [], sp: [], k: [], ph: [] };
    (function build() {
      const P = D.pieces, segs = [];
      const len = s => { let L = 0; for (let i = 1; i < s.length; i++) L += Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]); return L; };
      let prev = null;
      P.forEach((pc, k) => {
        pc.strokes.forEach((s, j) => {
          if (prev) {
            const d = Math.hypot(s[0][0] - prev[0], s[0][1] - prev[1]);
            segs.push({ type: 'move', from: prev, to: s[0], k, raw: (j === 0 ? 0.10 : 0.055) + d / 2600 });
          }
          segs.push({ type: 'stroke', pts: s, k, raw: Math.max(0.09, len(s) / 430) });
          prev = s[s.length - 1];
        });
        if (k === 1 && SHAKE > 0) segs.push({ type: 'shake', at: prev, k, fixed: SHAKE });
      });
      const APPROACH = 0.22;
      const first = P[0].strokes[0][0];
      segs.unshift({ type: 'move', from: [first[0] - 130, first[1] - 110, first[2]], to: first, k: 0, fixed: APPROACH, enter: true });
      const fixed = segs.reduce((s, g) => s + (g.fixed || 0), 0), raw = segs.reduce((s, g) => s + (g.raw || 0), 0);
      const sc = (DUR - fixed) / raw;
      segs.forEach(g => { g.dur = g.fixed || g.raw * sc; });
      let t0 = 0;
      const N = Math.ceil(DUR / DT) + 1;
      let si = 0;
      for (let n = 0; n < N; n++) {
        const t = Math.min(n * DT, DUR);
        while (si < segs.length - 1 && t > t0 + segs[si].dur) { t0 += segs[si].dur; si++; }
        const g = segs[si], u = c01((t - t0) / g.dur);
        let x, y, r, sp = 0;
        if (g.type === 'stroke') {
          const e = u - 0.15 * Math.sin(2 * Math.PI * u) / (2 * Math.PI);   // un poco mas lento al entrar/salir
          const s = g.pts; let L = 0; const acc = [0];
          for (let i = 1; i < s.length; i++) { L += Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]); acc.push(L); }
          const want = e * L; let i = 1; while (i < s.length - 1 && acc[i] < want) i++;
          const f = acc[i] > acc[i - 1] ? (want - acc[i - 1]) / (acc[i] - acc[i - 1]) : 0;
          x = lerp(s[i - 1][0], s[i][0], f); y = lerp(s[i - 1][1], s[i][1], f); r = lerp(s[i - 1][2], s[i][2], f); sp = 1;
        } else if (g.type === 'move') {
          const e = u * u * (3 - 2 * u);
          x = lerp(g.from[0], g.to[0], e); y = lerp(g.from[1], g.to[1], e) - Math.sin(Math.PI * u) * Math.min(30, 8 + Math.hypot(g.to[0] - g.from[0], g.to[1] - g.from[1]) * 0.12);
          r = lerp(g.from[2], g.to[2], e);
        } else { x = g.at[0]; y = g.at[1]; r = g.at[2]; }
        TL.t.push(t); TL.x.push(x); TL.y.push(y); TL.r.push(r); TL.sp.push(sp); TL.k.push(g.k);
        TL.ph.push(g.type === 'shake' ? (t - t0) : -1);
      }
      TL.shake0 = 0; let acc = 0; segs.forEach(g => { if (g.type === 'shake') TL.shake0 = acc; acc += g.dur; });
    })();
    const NS = TL.t.length;

    // celdas por pieza (cortadas a mitad de los huecos) => la pintura nunca se cuela en la pieza vecina
    const cells = (function () {
      const P = D.pieces, L = P.slice(0, 4), BIG = 1e4, out = [];
      L.forEach((p, i) => out.push([i ? (L[i - 1].bbox[1] + p.bbox[0]) / 2 : -BIG, i < 3 ? (p.bbox[1] + L[i + 1].bbox[0]) / 2 : BIG, -BIG, BIG]));
      const lf = P[4].bbox, hi = L.findIndex(p => p.bbox[0] < lf[1] && p.bbox[1] > lf[0]);
      const mid = (lf[3] + L[hi].bbox[2]) / 2;
      out[hi][2] = mid; out.push([out[hi][0], out[hi][1], -BIG, mid]);
      return out;
    })();

    // ---------------------------------------------------------------- capas
    const mk = (tag, css, cls) => { const e = document.createElement(tag); if (cls) e.className = cls; e.style.cssText = css; return e; };
    const gfPaint = mk('div', 'position:absolute;inset:0;background-color:transparent;display:none;pointer-events:none;', 'logoShape');
    const paintCv = mk('canvas', 'position:absolute;left:0;top:0;width:100%;height:100%;');
    gfPaint.appendChild(paintCv);
    const jetCv = mk('canvas', `position:absolute;left:${-PAD * U}px;top:${-PAD * U}px;width:${(BW + 2 * PAD) * U}px;height:${(BH + 2 * PAD) * U}px;pointer-events:none;display:none;`);
    const can = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const NZX = 20.5, NZY = 11.5;                                         // boquilla en el svg de la lata
    can.setAttribute('viewBox', '0 0 60 150');
    can.style.cssText = `position:absolute;left:0;top:0;width:${60 * CS * U}px;height:${150 * CS * U}px;opacity:0;transform-origin:${NZX * CS * U}px ${NZY * CS * U}px;pointer-events:none;overflow:visible;`;
    // misma forma/pose que la lata de la animacion, con el estilo de la lata original (contorno blanco, cuerpo oscuro)
    can.innerHTML = '<g fill="rgba(0,0,0,0.72)" stroke="#fff" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">'
      + '<path d="M7 46 Q7 27 30 25 Q53 27 53 46 V139 Q53 145 47 145 H13 Q7 145 7 139 Z"/>'
      + '<rect x="19" y="18" width="22" height="9" rx="2"/></g>'
      + '<g stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"><line x1="11" y1="76" x2="49" y2="76"/><line x1="11" y1="114" x2="49" y2="114"/></g>'
      + `<g class="act"><rect x="20" y="5" width="20" height="14" rx="4" fill="rgba(0,0,0,0.72)" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/><circle cx="${NZX}" cy="${NZY}" r="2.2" fill="#fff"/></g>`;
    const act = can.querySelector('.act');
    logo.after(gfPaint, jetCv, can);

    const cctx = paintCv.getContext('2d'), jctx = jetCv.getContext('2d');
    paintCv.width = Math.round(BW * K); paintCv.height = Math.round(BH * K);
    jetCv.width = Math.round((BW + 2 * PAD) * K); jetCv.height = Math.round((BH + 2 * PAD) * K);
    // sprite de pintura: nucleo plano (cubre) y borde suave (spray)
    const SR = 128, sprite = document.createElement('canvas'); sprite.width = sprite.height = 2 * SR;
    { const g = sprite.getContext('2d'), gr = g.createRadialGradient(SR, SR, 0, SR, SR, SR);
      gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.82, 'rgba(255,255,255,0.96)');
      gr.addColorStop(0.92, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(0, 0, 2 * SR, 2 * SR);
      // grano del aerosol en el borde del abanico
      let q = 4242; const rnd = () => (q = (q * 16807) % 2147483647) / 2147483647;
      g.fillStyle = '#fff';
      for (let i = 0; i < 1400; i++) {
        const rr = SR * (0.78 + 0.22 * Math.pow(rnd(), 0.7)), a = rnd() * 6.2832;
        g.globalAlpha = 0.25 + 0.6 * (1 - (rr / SR - 0.78) / 0.22) * rnd();
        g.beginPath(); g.arc(SR + Math.cos(a) * rr, SR + Math.sin(a) * rr, 0.6 + rnd() * 1.6, 0, 6.2832); g.fill();
      }
      g.globalAlpha = 1; }
    // particulas del chorro (deterministas)
    const JET = []; { let s = 90210; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < 240; i++) JET.push({ o: rnd(), rate: 5.5 + rnd() * 4, a: rnd() * 6.2832, d: Math.sqrt(rnd()), sz: 0.6 + rnd() * 1.5, w: (rnd() - 0.5) }); }

    const G = { drawn: 0, k: -1, clipped: false, shown: false, clipStr: null, complete: false };
    // la pintura de TODAS las piezas se queda en el canvas (nada aparece de golpe); cada toque se recorta
    // a la celda de su pieza para no manchar la letra vecina. El logo vectorial solo entra al final.
    function dab(i) {
      if (!TL.sp[i]) return;
      const k = TL.k[i];
      if (k !== G.k) {
        if (G.clipped) cctx.restore();
        G.k = k; const c = cells[k];
        cctx.save(); cctx.beginPath(); cctx.rect(c[0] * K, c[2] * K, (c[1] - c[0]) * K, (c[3] - c[2]) * K); cctx.clip(); G.clipped = true;
      }
      const rr = (TL.r[i] * 1.3 + 4) * K;                                 // grosor = grosor local de la letra
      cctx.globalAlpha = 0.35;
      cctx.drawImage(sprite, TL.x[i] * K - rr, TL.y[i] * K - rr, 2 * rr, 2 * rr);
      cctx.globalAlpha = 1;
    }
    function reset() {
      if (G.clipped) { cctx.restore(); G.clipped = false; }
      cctx.clearRect(0, 0, paintCv.width, paintCv.height);
      G.drawn = 0; G.k = -1; G.complete = false;
    }
    function showVector(all) {
      if (G.clipStr !== 'none') { logo.style.clipPath = 'none'; G.clipStr = 'none'; }
      logo.style.opacity = all ? 1 : 0;
    }
    function hide() { gfPaint.style.display = 'none'; jetCv.style.display = 'none'; can.style.opacity = 0; G.shown = false; reset(); }

    // estado de la lata en el tiempo local tl
    function sample(arr, f) { const i = Math.min(NS - 2, Math.max(0, Math.floor(f))), w = f - i; return arr[i] + (arr[i + 1] - arr[i]) * c01(w); }
    function canState(tl) {
      const f = Math.min(NS - 1, Math.max(0, tl / DT));
      const x = sample(TL.x, f), y = sample(TL.y, f), r = sample(TL.r, f);
      const i = Math.round(f), a = Math.max(0, i - 6), b = Math.min(NS - 1, i + 6);
      const vx = (TL.x[b] - TL.x[a]) / ((b - a) * DT || 1), vy = (TL.y[b] - TL.y[a]) / ((b - a) * DT || 1);
      let spr = 0; for (let j = Math.max(0, i - 7); j <= Math.min(NS - 1, i + 7); j++) spr += TL.sp[j]; spr /= 15;   // presion del boton (~30 ms)
      const shT = TL.ph[i];
      const shEnv = shT >= 0 ? ss(0, 0.06, shT) * (1 - ss(SHAKE - 0.08, SHAKE, shT)) : 0;
      const sh = shT >= 0 ? Math.sin(shT * 2 * Math.PI * 7) * shEnv : 0;
      return { x, y, r, vx, vy, spr, sh, shEnv };
    }

    function render(t) {
      const tl = t - START;
      if (tl < 0 || tl > DUR + EXIT) {
        if (G.shown) hide();
        showVector(tl > 0);
        return tl > 0 ? 'done' : 'before';
      }
      if (!G.shown) { gfPaint.style.display = 'block'; jetCv.style.display = 'block'; G.shown = true; }
      const target = tl >= DUR ? NS : Math.min(NS, Math.floor(tl / DT) + 1);
      if (target < G.drawn) reset();
      while (G.drawn < target) dab(G.drawn++);
      if (tl >= DUR && !G.complete) G.complete = true;
      // al terminar: el logo exacto se asienta sobre la pintura en 0.3 s (sin saltos)
      const settle = ss(DUR, DUR + SETTLE, tl);
      gfPaint.style.display = tl >= DUR + SETTLE ? 'none' : 'block';
      if (G.clipStr !== 'none') { logo.style.clipPath = 'none'; G.clipStr = 'none'; }
      logo.style.opacity = settle;

      // ---- lata ----
      const st = canState(Math.min(tl, DUR));
      const ex = ss(DUR, DUR + EXIT, tl);                                 // salida al terminar
      const enter = ss(0, 0.14, tl);
      const lift = 1 - st.spr;                                            // sin rociar: se separa de la pared
      const lagx = Math.max(-22, Math.min(22, -st.vx * 0.03)), lagy = Math.max(-22, Math.min(22, -st.vy * 0.03));
      // INWARD (corner): la lata pinta desde adentro (abajo-izquierda, espejada) para no salirse de pantalla
      const ox = INWARD ? -(98 + 14 * lift + 60 * ex) + lagx : 98 + 14 * lift + lagx + 60 * ex;   // boquilla respecto al punto
      const oy = INWARD ? 40 + 10 * lift + lagy + 50 * ex : -58 - 10 * lift + lagy - 80 * ex;
      const th0 = Math.atan2(oy, ox), ax = Math.sin(th0), ay = -Math.cos(th0);   // eje de la lata
      const nx = st.x + ox + st.sh * 9 * ax, ny = st.y + oy + st.sh * 9 * ay;
      const th = (INWARD ? Math.atan2(st.y - ny, st.x - nx) : Math.atan2(-(st.y - ny), -(st.x - nx))) * 180 / Math.PI + st.sh * 5;   // el chorro apunta al punto
      const hand = Math.sin(tl * 13.7) * 0.6 + Math.sin(tl * 29 + 1.3) * 0.35;
      can.style.opacity = (enter * (1 - ex)).toFixed(3);
      can.style.transform = `translate(${nx * U - NZX * CS * U}px, ${ny * U - NZY * CS * U + hand}px) rotate(${th.toFixed(2)}deg) scale(${((INWARD ? -1 : 1) * (1 + 0.06 * lift)).toFixed(3)}, ${(1 + 0.06 * lift).toFixed(3)})`;
      act.setAttribute('transform', `translate(0 ${(1.6 * st.spr).toFixed(2)})`);   // el boton se presiona al rociar

      // ---- chorro de spray (en el aire, de la boquilla al punto; no deja nada fuera del logo) ----
      jctx.clearRect(0, 0, jetCv.width, jetCv.height);
      const amt = st.spr * enter * (1 - ex);
      if (amt > 0.02) {
        const X = v => (v + PAD) * K, Y = v => (v + PAD) * K;
        const dx = st.x - nx, dy = st.y - ny, L = Math.hypot(dx, dy) || 1, px = -dy / L, py = dx / L;
        const wEnd = st.r * 0.75 + 6;
        // neblina del cono
        const g = jctx.createLinearGradient(X(nx), Y(ny), X(st.x), Y(st.y));
        g.addColorStop(0, `rgba(255,255,255,${0.8 * amt})`); g.addColorStop(0.3, `rgba(255,255,255,${0.34 * amt})`); g.addColorStop(1, `rgba(255,255,255,${0.1 * amt})`);
        jctx.fillStyle = g; jctx.beginPath();
        jctx.moveTo(X(nx + px * 1.2), Y(ny + py * 1.2));
        jctx.quadraticCurveTo(X(nx + dx * 0.6 + px * wEnd * 0.75), Y(ny + dy * 0.6 + py * wEnd * 0.75), X(st.x + px * wEnd), Y(st.y + py * wEnd));
        jctx.lineTo(X(st.x - px * wEnd), Y(st.y - py * wEnd));
        jctx.quadraticCurveTo(X(nx + dx * 0.6 - px * wEnd * 0.75), Y(ny + dy * 0.6 - py * wEnd * 0.75), X(nx - px * 1.2), Y(ny - py * 1.2));
        jctx.closePath(); jctx.fill();
        // neblina en el punto de impacto
        const ig = jctx.createRadialGradient(X(st.x), Y(st.y), 0, X(st.x), Y(st.y), wEnd * 1.25 * K);
        ig.addColorStop(0, `rgba(255,255,255,${0.32 * amt})`); ig.addColorStop(1, 'rgba(255,255,255,0)');
        jctx.fillStyle = ig; jctx.beginPath(); jctx.arc(X(st.x), Y(st.y), wEnd * 1.25 * K, 0, 6.2832); jctx.fill();
        // gotitas atomizadas
        jctx.fillStyle = '#fff';
        JET.forEach(p => {
          const ph = (tl * p.rate + p.o) % 1, e = 1 - Math.pow(1 - ph, 1.6);
          const spread = wEnd * p.d * e * (p.w < 0 ? -1 : 1);
          const qx = nx + dx * e + px * spread, qy = ny + dy * e + py * spread;
          jctx.globalAlpha = Math.pow(Math.sin(Math.PI * ph), 0.8) * 0.75 * amt;
          jctx.beginPath(); jctx.arc(X(qx), Y(qy), p.sz * K * (0.6 + 0.6 * e), 0, 6.2832); jctx.fill();
        });
        jctx.globalAlpha = 1;
      }
      return tl >= DUR + SETTLE ? 'done' : 'paint';
    }
    return { render, END: START + DUR + EXIT, TL, canState };
  }
  const START = 0.15, DUR = 4.0, SHAKE = 0.3, END = START + DUR + 0.35;
  const logo = document.getElementById('gkLogo'), wrap = document.getElementById('gkLogoWrap');
  // la animación se arma con el ancho REAL del logo (en celular es más chico que en PC)
  let gf = null, gfW = 0, lastT = 0;
  function build() {
    gfW = wrap.getBoundingClientRect().width;
    [...wrap.children].forEach(c => { if (c !== logo) c.remove(); });
    gf = KiwiGraffiti({ wrap, logo, width: gfW, start: START, dur: DUR, shake: SHAKE });
  }
  build();
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => {
    if (Math.abs(wrap.getBoundingClientRect().width - gfW) < 0.5) return;
    build(); gf.render(playing ? lastT : END + 1);
  }, 120); });
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) { gf.render(END + 1); return; }
  let t0 = null, playing = false;
  function loop(now) {
    if (t0 === null) t0 = now;
    const e = (now - t0) / 1000;
    lastT = Math.min(e, END + 0.05); gf.render(lastT);
    if (e < END + 0.05) requestAnimationFrame(loop); else playing = false;
  }
  const brand = document.getElementById('brand');
  function play() { if (playing) return; playing = true; t0 = null; gf.render(0); requestAnimationFrame(loop); }
  play();
  brand.addEventListener('mouseenter', play);
})();
