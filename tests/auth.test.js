const request = require('supertest');
const app = require('../app');

describe('Auth flow', () => {
  it('redirects to login when not authenticated', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(302);
    expect(res.headers.location).toBe('/auth/login');
  });

  it('allows login with seeded credentials and access dashboard, then logout', async () => {
    const agent = request.agent(app);

    // login
    const login = await agent
      .post('/auth/login')
      .type('form')
      .send({ email: 'admin@example.com', password: 'password123' });

    expect([302, 303]).toContain(login.status);

    // access dashboard
    const dash = await agent.get('/dashboard');
    expect(dash.status).toBe(200);
    expect(dash.text).toMatch(/Dashboard/);

    // logout
    const out = await agent.post('/auth/logout');
    expect([302, 303]).toContain(out.status);

    // access dashboard again should redirect to login
    const dash2 = await agent.get('/dashboard');
    expect(dash2.status).toBe(302);
    expect(dash2.headers.location).toBe('/auth/login');
  }, 15000);
});
