import assert from "node:assert/strict";
import { setImmediate } from "node:timers/promises";
import test from "node:test";
import { watchVisits } from "../src/visits.js";

const api = "https://example.test/";
const read = "GET https://example.test/api/visits?days=1";
const record = "POST https://example.test/api/visit";

function setup(t, responses) {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const storage = new Map();
  const calls = [];
  const counts = [];
  const page = Object.assign(new EventTarget(), { hidden: false });
  const mocks = {
    document: page,
    sessionStorage: {
      getItem: key => storage.get(key),
      setItem: (key, value) => storage.set(key, value),
    },
    fetch: async (url, { method }) => {
      calls.push(`${method} ${url}`);
      const totalVisits = await responses.shift();
      return { ok: true, json: async () => ({ totalVisits }) };
    },
  };
  for (const [key, value] of Object.entries(mocks)) {
    const original = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, { value, configurable: true });
    t.after(() => {
      if (original) Object.defineProperty(globalThis, key, original);
      else delete globalThis[key];
    });
  }
  return {
    start: options => watchVisits(api, count => counts.push(count), options),
    tick: async ms => { t.mock.timers.tick(ms); await setImmediate(); },
    calls, counts, page, storage,
  };
}

test("records once across React setup replay, polling and session reloads", async t => {
  const { start, calls, counts, tick, storage } = setup(t, [100, 102, 103]);
  start()();
  const stop = start();
  await tick(0);
  assert.equal(storage.get("portfolio_visit_recorded"), "true");
  await tick(30_000);
  stop();
  const stopReload = start();
  await tick(0);
  stopReload();
  await tick(60_000);
  assert.deepEqual(calls, [record, read, read]);
  assert.deepEqual(counts, [100, 102, 103]);
});

test("a read-only preview loads real totals without claiming a visit", async t => {
  const { start, calls, counts, tick, storage } = setup(t, [36, 37]);
  const stop = start({ readOnly: true });
  await tick(0);
  await tick(30_000);
  stop();
  assert.deepEqual(calls, [read, read]);
  assert.deepEqual(counts, [36, 37]);
  assert.equal(storage.size, 0);
});

test("pauses while hidden and reads the latest count on return", async t => {
  const { start, calls, counts, tick, page, storage } = setup(t, [0, 4]);
  storage.set("portfolio_visit_recorded", "true");
  const stop = start();
  await tick(0);
  page.hidden = true;
  page.dispatchEvent(new Event("visibilitychange"));
  await tick(60_000);
  assert.deepEqual(calls, [read]);
  page.hidden = false;
  page.dispatchEvent(new Event("visibilitychange"));
  await tick(0);
  assert.deepEqual(counts, [0, 4]);
  stop();
});

test("blocked storage and invalid responses never cause extra writes or fake counts", async t => {
  const { start, calls, counts, tick, storage } = setup(t, [23, -1, null, 26]);
  t.mock.method(console, "warn", () => {});
  t.mock.method(storage, "get", () => { throw new Error("Storage blocked"); });
  const stop = start();
  await tick(0);
  for (let i = 0; i < 3; i++) await tick(30_000);
  assert.deepEqual(calls, [record, read, read, read]);
  assert.deepEqual(counts, [23, 26]);
  stop();
});

test("a lost visit response recovers with a read and never repeats the write", async t => {
  const request = Promise.withResolvers();
  const { start, calls, counts, tick, page } = setup(t, [request.promise, 101]);
  t.mock.method(console, "warn", () => {});
  const stop = start();
  await tick(0);
  page.dispatchEvent(new Event("visibilitychange"));
  await tick(60_000);
  assert.deepEqual(calls, [record]);
  request.reject(new Error("Connection lost"));
  await tick(0);
  assert.deepEqual(counts, []);
  await tick(30_000);
  assert.deepEqual(calls, [record, read]);
  assert.deepEqual(counts, [101]);
  stop();
});

test("an unconfigured API leaves the counter inactive", async t => {
  const { calls, tick, storage } = setup(t, []);
  assert.equal(watchVisits(undefined, assert.fail), undefined);
  await tick(60_000);
  assert.deepEqual(calls, []);
  assert.equal(storage.size, 0);
});
