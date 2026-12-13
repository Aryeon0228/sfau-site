import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { releaseFor } from './downloads.mjs';

// 배포 전에 로그인 없이 접근 가능한지 확인한다. 설치 파일을 저장하거나 실행하지 않는다.
export async function verifyDownload(release, request = fetch) {
  if (release === null) return;
  const {url, size, sha256, file} = release;
  const res = await request(url, {signal: AbortSignal.timeout(180000)});
  if (res.status !== 200 || !res.body || (res.url && !res.url.startsWith('https://'))) {
    await res.body?.cancel();
    throw Error(`${file} 다운로드 실패 (HTTP ${res.status})`);
  }
  const hash = createHash('sha256');
  let bytes = 0;
  for await (const chunk of res.body) {
    bytes += chunk.byteLength;
    if (bytes > size) throw Error(`${file} 크기 초과`);
    hash.update(chunk);
  }
  if (bytes !== size || hash.digest('hex') !== sha256) {
    throw Error(`${file} 크기 또는 SHA-256 불일치`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const product of ['Clip','Post']) {
    const data = await readFile(new URL(`../data/SFAU-${product}.json`, import.meta.url), 'utf8');
    const release = releaseFor(product, JSON.parse(data));
    await verifyDownload(release);
    console.log(`SFAU ${product} · ${release ? '설치 파일 확인 완료' : '다운로드 준비 중'}`);
  }
}
