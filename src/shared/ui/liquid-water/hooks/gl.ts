/** инициализация WebGL-контекста воды: полноэкранный треугольник, программа, uniforms */

export function initWaterGL(
  canvas: HTMLCanvasElement,
  fragSource: string,
  vertSource: string,
  uniformNames: string[],
) {
  const gl = canvas.getContext('webgl', {
    premultipliedAlpha: true,
    alpha: true,
    antialias: false,
  }) as WebGLRenderingContext | null;

  if (!gl) return null;

  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!;

    gl.shaderSource(s, src);
    gl.compileShader(s);

    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  };

  const vs = sh(gl.VERTEX_SHADER, vertSource);
  const fs = sh(gl.FRAGMENT_SHADER, fragSource);

  if (!vs || !fs) return null;

  const p = gl.createProgram()!;

  gl.attachShader(p, vs);
  gl.attachShader(p, fs);
  gl.linkProgram(p);

  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;

  gl.useProgram(p);

  const buf = gl.createBuffer();

  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

  const loc = gl.getAttribLocation(p, 'a');

  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const u: Record<string, WebGLUniformLocation | null> = {};

  for (const n of uniformNames) u[n] = gl.getUniformLocation(p, n);

  return { gl, u };
}
