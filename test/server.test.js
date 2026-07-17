const assert = require('node:assert/strict');
const { test } = require('node:test');
const { createServer } = require('../src/server');

async function withServer(run) {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();

  try {
    await run(`http://127.0.0.1:${port}`);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

test('GET /feedback renders the feedback form', async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/feedback`);
    const body = await response.text();

    assert.equal(response.status, 200);
    assert.match(body, /<h1>Feedback<\/h1>/);
    assert.match(body, /Workflow or task/);
    assert.match(body, /Tools involved/);
    assert.match(body, /Expected outcome/);
  });
});

test('POST /feedback redirects to a thank-you page', async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/feedback`, {
      method: 'POST',
      body: new URLSearchParams({
        workflow: 'Summarize tickets',
        tools: 'Jira, GitHub',
        outcome: 'Create a PR checklist',
        priority: 'must-have'
      }),
      redirect: 'manual'
    });

    assert.equal(response.status, 303);
    assert.equal(response.headers.get('location'), '/feedback/thanks');
  });
});
