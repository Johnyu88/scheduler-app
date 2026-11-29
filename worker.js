// 背景執行「只排本單位」，畫面才不會卡住，倒數能持續更新
importScripts('rules.js', 'solver.js');
self.onmessage = (e) => {
  try {
    const plan = self.Solver.soloStart(e.data.unit);
    let sent = null;
    const t0 = Date.now();
    while (!plan.done) {
      self.Solver.soloStep(plan);
      if (plan.best !== sent) { sent = plan.best; self.postMessage({ best: sent }); }
      if (Date.now() - t0 > e.data.budget) break;
    }
    self.postMessage({ done: true });
  } catch (err) { self.postMessage({ error: String((err && err.message) || err) }); }
};
