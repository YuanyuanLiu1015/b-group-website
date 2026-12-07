/* B组正式调查版：接收并回传uuid/state，按服务端B1–B4结果回传groupb=1–4。 */
window.BGROUP_CONFIG = {
  demoMode: false,
  testMode: false, // 正式模式：必须从问卷公司带uuid和state的入口进入
  apiUrl: 'https://lrwgtvwbcwrhyytivrqk.supabase.co/functions/v1/bgroup-ingest',
  surveyReturnUrl: 'https://survey-au.yoursurveynow.com/survey/selfserve/53b/2611405?list=101&source=1', // 仅使用问卷公司提供的固定返回网址
  minViewSeconds: 1,
  requireBottomScroll: false,
  requestTimeoutMs: 15000
};
