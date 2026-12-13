import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { createHash } from 'node:crypto';
import { releaseFor } from '../src/lib/downloads.mjs';
import { verifyDownload } from '../src/lib/verify-downloads.mjs';

const sample = 'test fixture';
const record = {
  product: 'Clip', file: 'SFAU-Clip-Setup.exe', version: '0.2.0',
  size: sample.length, sha256: createHash('sha256').update(sample).digest('hex'),
};
const clip = releaseFor('Clip',record);

test('미출시 제품은 링크와 원격 요청이 없다', async () => {
  for (const product of ['Post','Clip']) {
    const empty = releaseFor(product, null);
    assert.equal(empty, null);
    await verifyDownload(empty, () => assert.fail('원격 요청 발생'));
  }
});

test('제품마다 해당 버전의 파일만 연결한다', () => {
  assert.ok(clip.url.endsWith('/clip-v0.2.0/SFAU-Clip-Setup.exe'));
  const post = releaseFor('Post', {...record, product:'Post', version:'0.1.0', file:'SFAU-Post-Setup.exe'});
  assert.ok(post.url.endsWith('/post-v0.1.0/SFAU-Post-Setup.exe'));
  assert.throws(() => releaseFor('Post', record));
});

test('시험판, 임의 주소, 잘못된 파일 정보를 사용하지 않는다', () => {
  for(const changed of [{file:'SFAU-Clip-Preview-Setup.exe'}, {file:'../file'}, {version:'../other'},
    {size:0}, {size:1.1}, {sha256:'abc'}, {version:'1.2.3-beta'}]) {
    assert.throws(() => releaseFor('Clip', {...record,...changed}));
  }
  assert.equal(releaseFor('Clip',{...record,url:'https://example.invalid/'}).url,clip.url);
});

test('다운로드한 내용이 서명 후 기록과 일치한다', async () => {
  await verifyDownload(clip, url => { assert.equal(url,clip.url); return new Response(sample); });
});

test('누락, 잘림, 크기 초과, 같은 크기의 다른 파일을 배포 전에 감지한다', async () => {
  await assert.rejects(verifyDownload(clip, () => new Response(null,{status:404})),/404/);
  for(const bytes of [sample.slice(1),sample+'!',sample.toUpperCase()]) {
    await assert.rejects(verifyDownload(clip, () => new Response(bytes)), /크기/);
  }
});
