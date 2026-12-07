// p5.js 負責主迴圈、滑鼠／鍵盤事件與畫面提示；3D 內容全部在 scene.js 由 three.js 繪製

function setup() {
  const cnv = createCanvas(windowWidth, windowHeight);
  cnv.id('hud');
  textFont('sans-serif');
  textSize(13);
  initScene();

  // 停用網頁右鍵選單，讓右鍵拖曳可以順暢平移鏡頭
  document.addEventListener('contextmenu', (e) => e.preventDefault());
}

function draw() {
  const dt = Math.min(deltaTime / 1000, 0.05);

  // 修正後的 WASD / 方向鍵平移方向（左鍵鏡頭往左移、右鍵鏡頭往右移）
  const keySpeed = 14;
  if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) panCamera(-keySpeed, 0);  // A / ← 往左移動視野
  if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) panCamera(keySpeed, 0);  // D / → 往右移動視野
  if (keyIsDown(UP_ARROW) || keyIsDown(87)) panCamera(0, keySpeed);     // W / ↑ 往前移動視野
  if (keyIsDown(DOWN_ARROW) || keyIsDown(83)) panCamera(0, -keySpeed);  // S / ↓ 往後移動視野

  updateScene(dt);
  renderScene();

  clear();
  noStroke();
  fill(255, 255, 255, 205);
  rect(12, 12, 320, 152, 8);
  fill(40, 60, 80);
  text('滾輪：縮放視野（可拉近特寫）', 24, 33);
  text('左鍵拖曳：旋轉視角｜上下移動：俯仰角', 24, 53);
  text('右鍵拖曳 / WASD / 方向鍵：平移移動視野', 24, 73);
  text('按鍵 1 樹屋｜2 農場｜3 涼亭｜4 海上屋｜0 全景', 24, 93);
  text(
    '視野：' + viewSize.toFixed(1) + ' 中心：(' + camTarget.x.toFixed(0) + ', ' + camTarget.z.toFixed(0) + ')',
    24,
    115
  );
  text('俯視角度：' + Math.round((elevationSmooth * 180) / Math.PI) + '°', 24, 135);
}

function mouseMoved() {
  setPitchFromMouse(mouseY);
}

function mouseDragged() {
  if (mouseButton === RIGHT || keyIsDown(SHIFT)) {
    panCamera(movedX, movedY);
  } else if (mouseButton === LEFT) {
    setPitchFromMouse(mouseY);
    rotateCamera(movedX);
  }
  return false;
}

function keyPressed() {
  if (key === '0') focusZone(0);
  else if (key === '1') focusZone(1);
  else if (key === '2') focusZone(2);
  else if (key === '3') focusZone(3);
  else if (key === '4') focusZone(4);
}

function mouseWheel(event) {
  zoomView(event.delta);
  return false;
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  resizeScene();
}