const { describe, it, after } = require('node:test');
const assert = require('node:assert/strict');
const { EventEmitter } = require('node:events');

const { log, cleanupTmp, captureOutput } = require('./helpers');

after(cleanupTmp);

function fakeReq(extra = {}) {
  return {
    method: 'GET',
    url: '/users?token=secret',
    originalUrl: '/users?token=secret',
    ...extra,
  };
}

function fakeRes(statusCode = 200) {
  const res = new EventEmitter();
  res.statusCode = statusCode;
  res.end = () => {};
  return res;
}

function instance(opts = {}) {
  return log.createLogger({
    console: { colorize: false, enableTimestamp: false },
    ...opts,
  });
}

describe('Express middleware (app.use(log))', () => {
  it('logs one line per request, strips the query and calls next once', () => {
    const inst = instance();
    const req = fakeReq();
    const res = fakeRes(201);
    let nextCalls = 0;

    const out = captureOutput(() => {
      inst(req, res, () => { nextCalls++; });
      assert.equal(nextCalls, 1, 'next() is called synchronously');
      res.emit('finish');
    });
    inst.close();

    assert.match(out, /\[info\]: GET \/users 201/);
    assert.ok(!out.includes('token=secret'), 'query string must not be logged');
    assert.ok(out.includes('"method":"GET"'));
    assert.ok(out.includes('"status":201'));
    assert.ok(out.includes('"duration"'));
  });

  it('emits a single line when finish and close both fire', () => {
    const inst = instance();
    const res = fakeRes();
    let nextCalls = 0;

    const out = captureOutput(() => {
      inst(fakeReq(), res, () => { nextCalls++; });
      res.emit('finish');
      res.emit('close');
    });
    inst.close();

    assert.equal(nextCalls, 1);
    assert.equal(out.trim().split('\n').length, 1);
  });

  it('still calls next when the request or response shape does not match', () => {
    const inst = instance();
    let nextCalls = 0;

    const out = captureOutput(() => {
      inst({ method: 'GET' }, fakeRes(), () => { nextCalls++; });     // no url
      inst(fakeReq(), { statusCode: 200 }, () => { nextCalls++; });   // no end/once
    });
    inst.close();

    assert.equal(nextCalls, 2);
    assert.equal(out, '');
  });

  it('request line is visible at level info', () => {
    const inst = log.createLogger({
      level: 'info',
      console: { colorize: false, enableTimestamp: false },
    });
    const res = fakeRes();

    const out = captureOutput(() => {
      inst(fakeReq(), res, () => {});
      res.emit('finish');
    });
    inst.close();

    assert.match(out, /\[info\]: GET \/users 200/);
  });

  it('does not change normal logging calls', () => {
    const inst = instance();

    const out = captureOutput(() => {
      inst('plain-message');
      inst.info('with-meta', { user: 1 });
      inst({ event: 'signup' });
    });
    inst.close();

    assert.ok(out.includes('[info]: plain-message'));
    assert.ok(out.includes('with-meta'));
    assert.ok(out.includes('"event":"signup"'));
  });

  it('survives log.close() before the response finishes', () => {
    const inst = instance();
    const res = fakeRes();

    assert.doesNotThrow(() => {
      inst(fakeReq(), res, () => {});
      inst.close();
      res.emit('finish');
    });
  });
});
