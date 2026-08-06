import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';

let client;
async function db() {
  if (!client) {
    client = new MongoClient(process.env.MONGO_URL);
    await client.connect();
  }
  return client.db(process.env.DB_NAME || 'ascend');
}

async function handle(request, { params }) {
  const path = (params?.path || []).join('/');
  const method = request.method;

  try {
    if (method === 'GET' && (path === '' || path === 'health')) {
      return NextResponse.json({ ok: true, service: 'ascend-marketplace' });
    }

    if (method === 'POST' && path === 'audit') {
      const body = await request.json();
      const database = await db();
      const doc = { ...body, id: crypto.randomUUID(), createdAt: new Date().toISOString(), type: 'audit' };
      await database.collection('leads').insertOne(doc);
      return NextResponse.json({ ok: true, id: doc.id });
    }

    if (method === 'POST' && path === 'newsletter') {
      const body = await request.json();
      const database = await db();
      const doc = { email: body.email, id: crypto.randomUUID(), createdAt: new Date().toISOString(), type: 'newsletter' };
      await database.collection('newsletter').insertOne(doc);
      return NextResponse.json({ ok: true });
    }

    if (method === 'POST' && path === 'contact') {
      const body = await request.json();
      const database = await db();
      const doc = { ...body, id: crypto.randomUUID(), createdAt: new Date().toISOString(), type: 'contact' };
      await database.collection('leads').insertOne(doc);
      return NextResponse.json({ ok: true, id: doc.id });
    }

    return NextResponse.json({ ok: false, error: 'Not found' }, { status: 404 });
  } catch (e) {
    return NextResponse.json({ ok: false, error: String(e.message || e) }, { status: 500 });
  }
}

export const GET = handle;
export const POST = handle;
export const PUT = handle;
export const DELETE = handle;
