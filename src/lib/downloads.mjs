// 제품 저장소의 정식 빌드만 이 형식의 파일을 만든다. null이면 준비 중이다.
export function releaseFor(product, record) {
  if (!['Clip', 'Post'].includes(product)) throw Error('알 수 없는 제품');
  if (record === null) return null;
  const file = `SFAU-${product}-Setup.exe`;
  if (record?.product !== product || record.file !== file ||
      typeof record.version !== 'string' || !/^\d+\.\d+\.\d+$/.test(record.version) ||
      !Number.isSafeInteger(record.size) || record.size <= 0 ||
      typeof record.sha256 !== 'string' || !/^[0-9a-f]{64}$/.test(record.sha256)) {
    throw Error(`SFAU ${product} 정식 설치 파일 정보를 확인하세요.`);
  }
  const {version, size, sha256} = record;
  const tag = `${product.toLowerCase()}-v${version}`;
  const url = `https://github.com/Aryeon0228/sfau-site/releases/download/${tag}/${file}`;
  return {product, file, size, version, sha256, url};
}
