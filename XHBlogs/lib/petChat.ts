/** Both pets use the site's existing chat contract and model configuration. */
export async function requestPetReply(message: string): Promise<string> {
  // GitHub Pages 是纯静态站点，没有 /api/chat 服务端路由。
  // 保留这个入口，让宠物在无法联网对话时能自然回退到本地台词。
  void message;
  throw new Error('AI 对话暂未在静态博客中启用');
}
