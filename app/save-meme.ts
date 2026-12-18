import { sky } from './artwork';

async function inlineAsset(url: string): Promise<string> {
  if (url.startsWith('data:')) return url;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Missing poster asset');
  const reader = new FileReader();
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

let assets: Promise<string[]> | undefined;

function getAssets(puppy: string) {
  assets ??= Promise.all([
    inlineAsset(puppy),
    inlineAsset('/fonts/fredoka-latin-wght-normal.woff2'),
    inlineAsset('/fonts/gochi-hand-latin-400-normal.woff2'),
  ]).catch(error => {
    assets = undefined;
    throw error;
  });
  return assets;
}

// Freeze the current joke before loading any files. Recompose for a square
// so neither the controls nor the visitor's viewport end up in the picture.
export async function saveMeme(index: number) {
  const defs = document.querySelector<SVGDefsElement>('.definitions > defs')!.cloneNode(true) as SVGDefsElement;
  const dog = defs.querySelector('image')!;
  const [photo, display, hand] = await getAssets(dog.getAttribute('href')!);
  dog.setAttribute('href', photo);
  const source = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1600" viewBox="0 0 1080 1080">
    <style>
      @font-face{font-family:Fredoka;font-weight:300 700;src:url("${display}")}
      @font-face{font-family:'Gochi Hand';src:url("${hand}")}
    </style>
    ${new XMLSerializer().serializeToString(defs)}
    <rect width="1080" height="1080" fill="${sky}"/>
    <use href="#cloud" x="-55" y="100" width="210" height="80"/>
    <use href="#cloud" x="900" y="210" width="225" height="85"/>
    <use href="#bank-left" x="-50" y="705" width="500" height="385"/>
    <use href="#bank-right" x="627" y="705" width="500" height="385"/>
    <use href="#wordmark" x="153" y="50" width="774" height="305"/>
    <use href="#spark" x="100" y="282" width="44" height="58"/>
    <use href="#spark" x="882" y="76" width="59" height="70"/>
    <use href="#spark" x="954" y="63" width="24" height="29"/>
    <use href="#left" width="337" height="178" x="18" y="383" transform="rotate(-11 186 472)"/>
    <use href="#right" width="337" height="178" x="725" y="383" transform="rotate(9 894 472)"/>
    <use href="#loop" width="162" height="86" x="83" y="570" transform="rotate(12 164 613)"/>
    <use href="#flourish" x="225" y="540" width="65" height="65"/>
    <use href="#flourish" x="225" y="540" width="65" height="65" transform="translate(1080 0) scale(-1 1)"/>
    <use href="#pup" x="207" y="418" width="666" height="666"/>
  </svg>`;
  const image = new Image();
  const src = URL.createObjectURL(new Blob([source], { type: 'image/svg+xml;charset=utf-8' }));
  try {
    image.src = src;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 1600;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas unavailable');
    ctx.drawImage(image, 0, 0);
    // A fixed-size poster can be encoded immediately. Chrome can defer
    // canvas.toBlob callbacks for seconds after a viewport change.
    const link = document.createElement('a');
    link.download = 'IMAO-' + (index + 1) + '.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  } finally {
    URL.revokeObjectURL(src);
  }
}
