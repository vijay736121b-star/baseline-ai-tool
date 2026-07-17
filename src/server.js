const http = require('node:http');

const PORT = Number.parseInt(process.env.PORT || '3000', 10);

function renderPage(title, body) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 760px; margin: 3rem auto; padding: 0 1rem; line-height: 1.6; }
    label { display: block; font-weight: 700; margin-top: 1rem; }
    input, select, textarea { box-sizing: border-box; width: 100%; padding: .7rem; margin-top: .35rem; }
    textarea { min-height: 7rem; }
    button { margin-top: 1rem; padding: .75rem 1rem; font-weight: 700; cursor: pointer; }
    .hint { color: #555; }
  </style>
</head>
<body>${body}</body>
</html>`;
}

function homePage() {
  return renderPage('baseline-ai-tool', `
    <main>
      <h1>baseline-ai-tool</h1>
      <p>An AI-powered productivity tool that automates developer tasks, integrates with GitHub/Jira/Slack, and improves workflow efficiency.</p>
      <p><a href="/feedback">Share feedback</a></p>
    </main>
  `);
}

function feedbackPage() {
  return renderPage('Feedback - baseline-ai-tool', `
    <main>
      <h1>Feedback</h1>
      <p class="hint">Tell us what workflow you want to improve and what outcome would save the most time.</p>
      <form method="post" action="/feedback">
        <label for="workflow">Workflow or task</label>
        <textarea id="workflow" name="workflow" required placeholder="Example: Summarizing Jira tickets before creating GitHub issues."></textarea>

        <label for="tools">Tools involved</label>
        <input id="tools" name="tools" required placeholder="Example: GitHub, Jira, Slack, CI">

        <label for="outcome">Expected outcome</label>
        <textarea id="outcome" name="outcome" required placeholder="Example: Draft a pull request summary and post it to Slack."></textarea>

        <label for="priority">Priority</label>
        <select id="priority" name="priority" required>
          <option value="must-have">Must-have</option>
          <option value="nice-to-have">Nice-to-have</option>
          <option value="exploratory">Exploratory idea</option>
        </select>

        <label for="context">Additional context</label>
        <textarea id="context" name="context" placeholder="Add examples, blockers, error messages, screenshots, or links."></textarea>

        <button type="submit">Submit feedback</button>
      </form>
    </main>
  `);
}

function thankYouPage() {
  return renderPage('Feedback received - baseline-ai-tool', `
    <main>
      <h1>Feedback received</h1>
      <p>Thanks for sharing feedback. Your workflow details will help prioritize the next improvements.</p>
      <p><a href="/feedback">Submit more feedback</a></p>
    </main>
  `);
}

function createServer() {
  return http.createServer((request, response) => {
    if (request.method === 'GET' && request.url === '/') {
      response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
      response.end(homePage());
      return;
    }

    if (request.method === 'GET' && request.url === '/feedback') {
      response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
      response.end(feedbackPage());
      return;
    }

    if (request.method === 'POST' && request.url === '/feedback') {
      request.resume();
      response.writeHead(303, { location: '/feedback/thanks' });
      response.end();
      return;
    }

    if (request.method === 'GET' && request.url === '/feedback/thanks') {
      response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
      response.end(thankYouPage());
      return;
    }

    response.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    response.end('Not found');
  });
}

if (require.main === module) {
  createServer().listen(PORT, () => {
    console.log(`baseline-ai-tool listening on http://localhost:${PORT}`);
  });
}

module.exports = { createServer };
