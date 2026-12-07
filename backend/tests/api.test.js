import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test_jwt_secret_key_for_help_and_happiness_warehouse_suite';

import app from '../app.js';
import Admin from '../models/Admin.js';
import { ensureDefaultSeedData } from '../utils/seedData.js';

let mongoServer;
let adminToken;
let createdInquiryId;
let createdServiceId;
let createdCaseId;
let createdClientId;

before(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
  await ensureDefaultSeedData();

  const passwordHash = await Admin.hashPassword('StrongAdminPass123!');
  await Admin.create({
    name: 'Justina Han',
    email: 'admin@helpandhappinesss.com',
    passwordHash,
    role: 'superadmin',
    isActive: true,
  });
});

after(async () => {
  await mongoose.disconnect();
  if (mongoServer) {
    await mongoServer.stop();
  }
});

describe('HELP AND HAPPINESS Full-Stack API Integration Tests', () => {
  it('GET /api/health returns 200 OK', async () => {
    const res = await request(app).get('/api/health');
    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
  });

  it('GET /api/services returns all 17 seeded bilingual services', async () => {
    const res = await request(app).get('/api/services');
    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.data.length, 17);

    const detail = await request(app).get('/api/services/china-warehouse-services');
    assert.equal(detail.status, 200);
    assert.equal(detail.body.data.title.en, 'China Warehouse Services');
    assert.equal(detail.body.data.title.zh, '中国仓储服务');
  });

  it('GET /api/case-studies returns 4 seeded illustrative frameworks', async () => {
    const res = await request(app).get('/api/case-studies');
    assert.equal(res.status, 200);
    assert.equal(res.body.data.length, 4);
    assert.equal(res.body.data[0].isPlaceholder, true);
  });

  it('GET /api/clients excludes unauthorized Pinduoduo & FamilyMart logos from public view', async () => {
    const res = await request(app).get('/api/clients');
    assert.equal(res.status, 200);
    assert.equal(res.body.data.length, 0);
  });

  it('GET /api/content returns seeded bilingual website & SEO content', async () => {
    const res = await request(app).get('/api/content');
    assert.equal(res.status, 200);
    assert.equal(res.body.data.contact.email, 'justinahan@helpandhappinesss.com');
    assert.equal(res.body.data.contact.whatsapp, '+86 18916909892');
    assert.ok(res.body.data.seo_pages.home.title.en);
  });

  it('GET /sitemap.xml and /robots.txt return valid SEO documents', async () => {
    const sitemap = await request(app).get('/sitemap.xml');
    assert.equal(sitemap.status, 200);
    assert.match(sitemap.text, /<urlset/);
    assert.match(sitemap.text, /\/services\/china-warehouse-services/);

    const robots = await request(app).get('/robots.txt');
    assert.equal(robots.status, 200);
    assert.match(robots.text, /Disallow: \/admin/);
    assert.match(robots.text, /Sitemap:/);
  });

  it('POST /api/inquiries validates required fields, email format, and honeypot spam check', async () => {
    const badRes = await request(app).post('/api/inquiries').send({
      name: 'Alex',
      email: 'not-an-email',
    });
    assert.equal(badRes.status, 400);
    assert.ok(badRes.body.errors);

    const spamRes = await request(app).post('/api/inquiries').send({
      name: 'Bot',
      company: 'Spam Co',
      country: 'US',
      email: 'bot@example.com',
      whatsapp: '+15550001111',
      serviceType: 'China Warehouse Services',
      cargoType: 'Boxes',
      volume: '10 CBM',
      storageDuration: '1 month',
      destination: 'USA',
      requirements: 'Automated spam submission test.',
      website: 'http://spam.example',
    });
    assert.equal(spamRes.status, 400);
  });

  it('POST /api/inquiries saves valid inquiry to MongoDB', async () => {
    const res = await request(app).post('/api/inquiries').send({
      name: 'David Miller',
      company: 'Pacific Goods Ltd',
      country: 'Australia',
      email: 'david@pacificgoods.example',
      whatsapp: '+61 400 123 456',
      serviceType: 'Cargo Consolidation',
      cargoType: 'Homeware & Packaging',
      volume: '18 CBM',
      storageDuration: 'Short-Term Transit (1 - 14 days)',
      destination: 'Sydney, Australia',
      requirements: 'Need consolidation from 3 suppliers in Zhejiang and Jiangsu into Shanghai.',
      language: 'en',
    });
    assert.equal(res.status, 201);
    assert.equal(res.body.success, true);
    createdInquiryId = res.body.data.id;
    assert.ok(createdInquiryId);
  });

  it('Protected admin endpoints reject unauthenticated requests', async () => {
    const inqRes = await request(app).get('/api/inquiries');
    assert.equal(inqRes.status, 401);

    const clientAdminRes = await request(app).get('/api/clients/admin/all');
    assert.equal(clientAdminRes.status, 401);

    const contentPut = await request(app).put('/api/content/footer').send({ data: {} });
    assert.equal(contentPut.status, 401);
  });

  it('Admin login succeeds with valid credentials and rejects wrong password', async () => {
    const failRes = await request(app).post('/api/auth/login').send({
      email: 'admin@helpandhappinesss.com',
      password: 'WrongPassword!',
    });
    assert.equal(failRes.status, 401);

    const okRes = await request(app).post('/api/auth/login').send({
      email: 'admin@helpandhappinesss.com',
      password: 'StrongAdminPass123!',
    });
    assert.equal(okRes.status, 200);
    assert.ok(okRes.body.token);
    adminToken = okRes.body.token;
  });

  it('Admin can view, update status, and delete inquiries', async () => {
    const listRes = await request(app)
      .get('/api/inquiries')
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(listRes.status, 200);
    assert.equal(listRes.body.stats.total, 1);
    assert.equal(listRes.body.stats.new, 1);

    const patchRes = await request(app)
      .patch(`/api/inquiries/${createdInquiryId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ status: 'quoted', adminNotes: 'Sent consolidation rate card.' });
    assert.equal(patchRes.status, 200);
    assert.equal(patchRes.body.data.status, 'quoted');

    const delRes = await request(app)
      .delete(`/api/inquiries/${createdInquiryId}`)
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(delRes.status, 200);
  });

  it('Admin CRUD works for Services, Case Studies, Clients, and Website Content', async () => {
    // Create & delete Service
    const svcCreate = await request(app)
      .post('/api/services')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        slug: 'custom-bonded-staging',
        category: 'warehousing',
        title: { en: 'Custom Staging', zh: '定制暂存' },
        shortDescription: { en: 'Custom staging test', zh: '定制暂存测试' },
      });
    assert.equal(svcCreate.status, 201);
    createdServiceId = svcCreate.body.data._id;

    const svcUpdate = await request(app)
      .put(`/api/services/${createdServiceId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ isCore: false, order: 99 });
    assert.equal(svcUpdate.status, 200);

    const svcDel = await request(app)
      .delete(`/api/services/${createdServiceId}`)
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(svcDel.status, 200);

    // Create & delete Case Study
    const csCreate = await request(app)
      .post('/api/case-studies')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        slug: 'test-case-model',
        category: 'International Trade',
        isPlaceholder: true,
        title: { en: 'Test Case', zh: '测试案例' },
      });
    assert.equal(csCreate.status, 201);
    createdCaseId = csCreate.body.data._id;

    const csDel = await request(app)
      .delete(`/api/case-studies/${createdCaseId}`)
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(csDel.status, 200);

    // Create Authorized Client and verify public visibility
    const clCreate = await request(app)
      .post('/api/clients')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: { en: 'Authorized Partner Co', zh: '授权伙伴公司' },
        isAuthorized: true,
        logoUrl: 'https://example.com/logo.png',
      });
    assert.equal(clCreate.status, 201);
    createdClientId = clCreate.body.data._id;

    const publicClients = await request(app).get('/api/clients');
    assert.equal(publicClients.body.data.length, 1);

    await request(app)
      .delete(`/api/clients/${createdClientId}`)
      .set('Authorization', `Bearer ${adminToken}`);

    // Update Website Content
    const contentPut = await request(app)
      .put('/api/content/footer')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        data: {
          tagline: {
            en: 'Your Trusted Warehousing & Logistics Partner in China.',
            zh: '您值得信赖的中国仓储与物流合作伙伴。',
          },
          copyright: {
            en: '© 2026 HELP AND HAPPINESS WAREHOUSE AND LOGISTICS. All Rights Reserved.',
            zh: '© 2026 HELP AND HAPPINESS WAREHOUSE AND LOGISTICS. 保留所有权利。',
          },
        },
      });
    assert.equal(contentPut.status, 200);
  });

  it('Upload status endpoint reports Cloudinary configuration accurately', async () => {
    const res = await request(app)
      .get('/api/upload/status')
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(res.status, 200);
    assert.equal(res.body.cloudinaryConfigured, false);
  });
});
