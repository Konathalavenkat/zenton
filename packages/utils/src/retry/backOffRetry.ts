export const backoffRetry = async (fn: any, retries = 5, delay = 300) => {
  for (let i = 0; i < retries; i++) {
    try { return await fn(); }
    catch (e) {
      if (i === retries - 1) throw e;
      await new Promise(r => setTimeout(r, delay * 2 ** i));
    }
  }
};
