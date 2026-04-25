const CONCURRENCY_LIMIT = 8;

async function checkUrl(url, options = { method: "HEAD" }) {
  try {
    const response = await fetch(url, options);
    if (response.ok) {
      return true;
    }
    if (options.method === "HEAD") {
      return checkUrl(url, { method: "GET" });
    }
  } catch (error) {
    if (options.method === "HEAD") {
      return checkUrl(url, { method: "GET" });
    }
  }
  return false;
}

export async function validateManifest(entries = []) {
  const validEntries = [];
  let currentIndex = 0;

  async function worker() {
    while (true) {
      const index = currentIndex;
      currentIndex += 1;
      if (index >= entries.length) break;

      const entry = entries[index];
      const [thumbOk, srcOk] = await Promise.all([
        checkUrl(entry.thumb),
        checkUrl(entry.src),
      ]);

      if (thumbOk && srcOk) {
        validEntries.push(entry);
      }
    }
  }

  const workers = Array.from(
    { length: Math.min(CONCURRENCY_LIMIT, Math.max(entries.length, 1)) },
    () => worker()
  );

  await Promise.all(workers);
  return validEntries;
}

export async function fetchAndValidateManifest() {
  const response = await fetch(`/images/manifest.json?ts=${Date.now()}`);
  if (!response.ok) {
    throw new Error("Unable to load image manifest");
  }
  const manifest = await response.json();
  const validEntries = await validateManifest(Array.isArray(manifest) ? manifest : []);
  return groupByCategory(validEntries);
}

export function groupByCategory(entries) {
  return entries.reduce((acc, entry) => {
    if (!entry.category) {
      return acc;
    }
    if (!acc[entry.category]) {
      acc[entry.category] = [];
    }
    acc[entry.category].push(entry);
    return acc;
  }, {});
}

