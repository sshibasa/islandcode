let terrain = [];
let flying = 0;
let cols, rows;
let scl = 20; // Scale of each square
let w; // width of the terrain map
let h; // height of the terrain map

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
  // Calculate cols and rows based on window size and scale
  w = windowWidth * 1.5; // Make the terrain larger than the window to fill the view
  h = windowHeight * 1.5;
  cols = floor(w / scl);
  rows = floor(h / scl);

  // Initialize terrain array
  for (let x = 0; x < cols; x++) {
    terrain[x] = [];
    for (let y = 0; y < rows; y++) {
      terrain[x][y] = 0; // Initialize all to 0
    }
  }
}

function draw() {
  flying -= 0.05; // Make the terrain move slightly

  let yoff = flying;
  for (let y = 0; y < rows; y++) {
    let xoff = 0;
    for (let x = 0; x < cols; x++) {
      // Perlin noise for terrain height. Adjust the multiplier for more or less dramatic hills.
      terrain[x][y] = map(noise(xoff, yoff), 0, 1, -100, 100);
      xoff += 0.2; // Adjust for horizontal noise detail
    }
    yoff += 0.2; // Adjust for vertical noise detail
  }

  // Ocean color changes with mouseY position
  let oceanColorStart = color(0, 70, 100); // Darker blue
  let oceanColorEnd = color(0, 150, 255); // Lighter blue
  let oceanColor = lerpColor(oceanColorStart, oceanColorEnd, mouseY / height);

  background(oceanColor); // Set background to ocean color

  // Camera setup for a better view of the island
  // Move camera back to see the whole scene, rotate to look down slightly
  camera(0, -windowHeight / 4, (height / 2) / tan(PI / 6), 0, 0, 0, 0, 1, 0);

  // Position the terrain in the middle
  translate(-w / 2, -h / 2);

  // Draw the terrain (island)
  for (let y = 0; y < rows - 1; y++) {
    beginShape(TRIANGLE_STRIP);
    for (let x = 0; x < cols; x++) {
      // Define a threshold for land/ocean
      let landThreshold = 0; // Adjust this value to change island size/height
      let landColorStart = color(0, 100, 0); // Dark green
      let landColorEnd = color(100, 50, 0); // Brown

      let z1 = terrain[x][y];
      let z2 = terrain[x][y + 1];

      // Assign color based on height
      if (z1 > landThreshold) {
        let landLerp = map(z1, landThreshold, 100, 0, 1);
        fill(lerpColor(landColorStart, landColorEnd, landLerp));
      } else {
        fill(oceanColor); // Ocean color from mouse position
      }
      vertex(x * scl, y * scl, z1);

      if (z2 > landThreshold) {
        let landLerp = map(z2, landThreshold, 100, 0, 1);
        fill(lerpColor(landColorStart, landColorEnd, landLerp));
      } else {
        fill(oceanColor); // Ocean color from mouse position
      }
      vertex(x * scl, (y + 1) * scl, z2);
    }
    endShape();
  }
}

// Handle window resizing
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  // Recalculate cols and rows based on new window size
  w = windowWidth * 1.5;
  h = windowHeight * 1.5;
  cols = floor(w / scl);
  rows = floor(h / scl);

  // Reinitialize terrain array with new dimensions
  terrain = [];
  for (let x = 0; x < cols; x++) {
    terrain[x] = [];
    for (let y = 0; y < rows; y++) {
      terrain[x][y] = 0;
    }
  }
}
