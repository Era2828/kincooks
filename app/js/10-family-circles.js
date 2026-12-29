/* ============================================================================
   KINCOOKS  |  FAMILY CIRCLES
   Private sharing. Recipes are encrypted with the family code before they leave the device.
   ============================================================================
   In this file:
     enc, dec, b64  Converts between text and bytes.
     canLock        Can this browser encrypt?
     sha            A one-way fingerprint, used for PINs and circle tags.
     keys           Keys already worked out.
     keyOf          Turns a family code into an encryption key.
     newCode        Makes a random 12-character family code.
     cleanCode      Tidies a code someone typed.
     pushFam        Saves your locked recipes to the shared space.
     readFam        Unlocks the recipes sent to your circles.
     sendFam        Locks a recipe with the family code and sends it.
   ============================================================================ */

/* Converts between text and bytes. */
const enc = new TextEncoder(),
  dec = new TextDecoder(),
  b64 = b => {
    let s = '';
    for (const x of new Uint8Array(b)) s += String.fromCharCode(x);
    return btoa(s);
  },
  unb = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));

/* Can this browser encrypt? */
const canLock = () => !!(globalThis.crypto && crypto.subtle);

/* A one-way fingerprint, used for PINs and circle tags. */
const sha = async s =>
  canLock()
    ? [...new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(s)))]
        .map(x => x.toString(16).padStart(2, '0'))
        .join('')
    : String([...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7));

/* Keys already worked out. */
const keys = {};

/* Turns a family code into an encryption key. */
const keyOf = async code =>
  (keys[code] ??= (async () => {
    const m = await crypto.subtle.importKey('raw', enc.encode(code), 'PBKDF2', false, ['deriveKey']);
    return {
      tag: (await sha('tag:' + code)).slice(0, 20),
      key: await crypto.subtle.deriveKey(
        { name: 'PBKDF2', salt: enc.encode('kincooks-family'), iterations: 120000, hash: 'SHA-256' },
        m,
        { name: 'AES-GCM', length: 256 },
        false,
        ['encrypt', 'decrypt']
      )
    };
  })());

/* Makes a random 12-character family code. */
const newCode = () => {
  const a = 'abcdefghjkmnpqrstuvwxyz23456789',
    r = crypto.getRandomValues(new Uint32Array(12));
  return [...r].map((x, n) => (n && n % 4 === 0 ? '-' : '') + a[x % a.length]).join('');
};

/* Tidies a code someone typed. */
const cleanCode = v =>
  String(v || '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .replace(/(.{4})(?=.)/g, '$1-');

/* Saves your locked recipes to the shared space. */
async function pushFam() {
  save('fammine', famMine);
  let c = famMine.slice(-40);
  while (JSON.stringify(c).length > 220000) c = c.slice(1);
  famMine = c;
  if (!pdb) return false;
  try {
    await pdb.doc('family/' + uid).set({ c: plain(c) });
    return true;
  } catch {
    return false;
  }
}

/* Unlocks the recipes sent to your circles. */
async function readFam() {
  if (acctOn()) return circLoad();
  const cs = ST.me.circles,
    out = [];
  if (canLock())
    for (const c of cs) {
      const { tag, key } = await keyOf(c.code);
      for (const x of famRaw)
        if (x.g === tag)
          try {
            out.push({
              ...JSON.parse(
                dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb(x.iv) }, key, unb(x.d)))
              ),
              circle: c.n,
              iv: x.iv,
              at: +x.at || 0,
              me: x.me
            });
          } catch {}
    }
  feed = out.sort((a, b) => b.at - a.at);
  if (['kitchen', 'kids'].includes(cur)) refresh();
}

/* Locks a recipe with the family code and sends it. */
async function sendFam(circle, card, note, by) {
  if (acctOn()) {
    if (!circOn()) return false;
    const { u, ...c } = card,
      r = [...crypto.getRandomValues(new Uint8Array(8))].map(x => x.toString(16).padStart(2, '0')).join('');
    try {
      await circSend(circle, 'r:' + r, { c, note: clip(note, 300), by: clip(circle.me, 40) });
    } catch {
      return false;
    }
    circLoad();
    return true;
  }
  const { tag, key } = await keyOf(circle.code),
    iv = crypto.getRandomValues(new Uint8Array(12)),
    { u, ...c } = card;
  const d = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    enc.encode(JSON.stringify({ c, note: clip(note, 300), by: clip(by, 40), kid: kids ? 1 : 0 }))
  );
  famMine = [...famMine, { g: tag, iv: b64(iv), d: b64(d), at: Date.now() }];
  return pushFam();
}
