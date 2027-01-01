// Check public links without submitting forms or credentials.
const data = require("../data/portfolio.json");
const urls = [...new Set([
  data.site, data.github, data.linkedin, data.leetcode,
  ...data.experience.flatMap(item => item.url ? [item.url] : []),
  ...data.projects.flatMap(project => [project.repo, project.demo].filter(Boolean)),
])];
(async () => {
  const results = await Promise.all(urls.map(async url => {
    try {
      const response = await fetch(url, { method: "GET", redirect: "follow", signal: AbortSignal.timeout(25000) });
      await response.body?.cancel();
      return { url, status: response.status, finalUrl: response.url };
    } catch (error) { return { url, error: error.message }; }
  }));
  for (const result of results) console.log(JSON.stringify(result));
})().catch(error => { console.error(error); process.exitCode = 1; });
