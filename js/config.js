/* V9.1 问卷公司联调版：uuid/state 原样回传，groupb=1/2/3/4。 */
window.BGROUP_CONFIG = {
  demoMode: false,
  testMode: true, // 正式发放前关闭，并完成端到端验证
  apiUrl: 'https://lrwgtvwbcwrhyytivrqk.supabase.co/functions/v1/bgroup-ingest',
  surveyReturnUrl: 'https://survey-au.yoursurveynow.com/survey/selfserve/53b/2611405?list=101&source=1', // 仅使用问卷公司提供的固定返回网址
  minViewSeconds: 1,
  requireBottomScroll: false,
  requestTimeoutMs: 15000
};
