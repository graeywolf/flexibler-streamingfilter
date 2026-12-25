// Szenen zu 4.58: Neue Staffeln im Hintergrund, Abfragen-Zähler (Zahlen und Zustimmung nachgestellt)
module.exports = {
  name: 'neu-in-4.58',
  seed: async () => { localStorage.su_newscheck = String(Date.now()); },
  scenes: async h => {
    const { step, cap, ev, w, tap, page: p } = h, da = (f, a) => p.waitForFunction(f, a, { timeout: 30000 }).catch(() => {});
    const ende = async () => { await ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await w(900); await ev(() => { state.view = 'discover'; loadView(true); }); await w(600); };
    await step('hg', async cut => {
      await da(() => document.querySelectorAll('#grid > .card').length > 3);
      await ev(() => { hgDarf = () => true; Notification.requestPermission = async () => 'granted'; hgStell = async () => { hgOk = true; hgS = { last: Date.now() - 5 * 36e5, n: 12 }; await hgZeig(); }; hgLies = async () => hgS; state.opts.notify.hg = false; openSettings('#secNotify'); });
      await da(() => $('#nHg').offsetParent); await w(600); await ev(() => $('#nHg').closest('label').scrollIntoView({ block: 'center' })); await cap('🌙 Neue Staffeln: auch wenn die App zu ist'); await w(500); cut(); await w(1200);
      await tap('#nHg'); await da(() => /Zuletzt nachgesehen/.test($('#hgStand').textContent)); await w(1200); await cap('Mit „Jetzt testen“ und letzter Prüfung'); await w(2600); await ende();
    });
    await step('zaehler', async cut => {
      await ev(() => { const z = {}, n = [150, 38, 12, 0, 0, 21, 40, 9, 3, 0, 0, 14, 31, 22, 0, 5, 0, 18, 27, 11, 0, 2, 8, 19, 33, 7]; n.forEach((m, i) => { if (m) z[new Date(Date.now() - (n.length - 1 - i) * 864e5).toISOString().slice(0, 10)] = { m, t: i % 3 }; }); store.set('su_ausz', z); localStorage.setItem('su_sakey', 'demo'); AUS.busy = true; AUS.q = null; openSettings('#secAus'); });
      await da(() => $('#saStand .avb')?.offsetParent); await w(600); await ev(() => $('#saStand').scrollIntoView({ block: 'center' })); await cap('📊 Wie viele der 1000 Abfragen sind weg?'); await w(400); cut(); await w(2800);
      await ev(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await w(800); await ev(() => { openDev(); }); await da(() => $('#devBody .avb')); await ev(() => $('#devBody .avb').scrollIntoView({ block: 'center' })); await cap('Im Entwickler-Fenster auch: wofür'); await w(3000); await ende();
    });
  },
};
