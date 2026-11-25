const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    const assetPath = url.pathname === '/' ? '/index.html' : url.pathname;
    return env.ASSETS.fetch(new Request(new URL(assetPath, request.url), request));
  }
};

export default worker;
