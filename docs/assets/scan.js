// Bake the point cloud once. WebGL never participates in page compositing:
// the DOM retains its original 2D layers even on the first mode switch.
const vertex = `#version 300 es
out vec2 uv;
void main() {
  uv = vec2(gl_VertexID == 1 ? 2. : 0., gl_VertexID == 2 ? 2. : 0.);
  gl_Position = vec4(uv * 2. - 1., 0., 1.);
}`;

const fragment = `#version 300 es
precision highp float;
uniform sampler2D camera;
in vec2 uv;
out vec4 color;

float luminance(vec2 offset) {
  vec2 stepSize = 1.5 / vec2(textureSize(camera, 0));
  return dot(texture(camera, uv + stepSize * offset).rgb, vec3(.299, .587, .114));
}

void main() {
  vec2 pixel = uv * vec2(textureSize(camera, 0));
  float dx = luminance(vec2(1,0)) - luminance(vec2(-1,0));
  float dy = luminance(vec2(0,1)) - luminance(vec2(0,-1));
  float edge = smoothstep(.025,.25,length(vec2(dx,dy)));
  float light = luminance(vec2(0));
  vec2 cell = fract(pixel / 5.) - .5;
  float point = 1. - smoothstep(.04, .31, length(cell));
  vec3 ice = vec3(.42,.82,1.);
  vec3 base = vec3(.014,.028,.058) + vec3(.22,.37,.53) * light;
  vec3 cloud = ice * (edge * .75 + point * (sqrt(light) * 1.3 + .06));
  color = vec4(base + cloud, 1.);
}`;

export async function render() {
  const image = document.querySelector('.layer');
  await image.decode();
  const output = document.querySelector('.scan canvas').getContext('2d');
  if (!output) return;
  const canvas = document.createElement('canvas');
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const gl = canvas.getContext('webgl2', { antialias: false, depth: false });
  if (!gl) return;

  function draw() {
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }
    gl.useProgram(program);
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    output.drawImage(canvas, 0, 0);
    gl.deleteTexture(texture);
    gl.useProgram(null);
    gl.deleteProgram(program);
  }
  draw();
  gl.getExtension('WEBGL_lose_context')?.loseContext();
}
