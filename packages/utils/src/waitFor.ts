export const waitFor = async (fn : any, interval = 100, timeout = 5000) => {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    if (await fn()) return true;
    await new Promise(r => setTimeout(r, interval));
  }
  throw new Error("waitFor: timeout");
};

export default waitFor;