const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '..', 'ui', 'pending-entry.js'), 'utf8');
const context = { window: {} };
vm.runInNewContext(source, context);
const { findLoadedEntryId } = context.window.MiaoClipPendingEntry;

test('notification click before initial history load is resolved when history arrives', () => {
  const pendingId = 'entry-from-notification';
  assert.equal(findLoadedEntryId([], pendingId), null);
  assert.equal(findLoadedEntryId([{ id: pendingId }, { id: 'another-entry' }], pendingId), pendingId);
});

test('pending notification target is retained until its entry is loaded', () => {
  const pendingId = 'entry-from-notification';
  assert.equal(findLoadedEntryId([{ id: 'another-entry' }], pendingId), null);
  assert.equal(findLoadedEntryId([{ id: pendingId }], pendingId), pendingId);
});

test('empty and invalid pending targets are ignored', () => {
  assert.equal(findLoadedEntryId([{ id: 'entry' }], null), null);
  assert.equal(findLoadedEntryId([{ id: 'entry' }], ''), null);
  assert.equal(findLoadedEntryId([{ id: 'entry' }], 42), null);
});
