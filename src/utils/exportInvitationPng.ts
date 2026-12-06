import QRCode from 'qrcode';
import { WEDDING_DATA, WeddingConfig } from '../config/wedding';

function drawCornerOrnament(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scaleX: number,
  scaleY: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scaleX, scaleY);
  ctx.strokeStyle = '#B88A36';
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(0, 120);
  ctx.lineTo(0, 28);
  ctx.quadraticCurveTo(0, 0, 28, 0);
  ctx.lineTo(120, 0);
  ctx.stroke();

  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(14, 100);
  ctx.lineTo(14, 34);
  ctx.quadraticCurveTo(14, 14, 34, 14);
  ctx.lineTo(100, 14);
  ctx.stroke();

  // Botanical petal accent
  ctx.fillStyle = 'rgba(184, 138, 54, 0.16)';
  ctx.beginPath();
  ctx.moveTo(22, 22);
  ctx.quadraticCurveTo(45, 25, 52, 52);
  ctx.quadraticCurveTo(25, 45, 22, 22);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(22, 22, 3.5, 0, Math.PI * 2);
  ctx.fillStyle = '#B88A36';
  ctx.fill();

  ctx.restore();
}

function drawRings(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
  ctx.save();
  const gradA = ctx.createLinearGradient(cx - 75, cy - 45, cx + 10, cy + 45);
  gradA.addColorStop(0, '#8E6619');
  gradA.addColorStop(0.35, '#F3E5AB');
  gradA.addColorStop(0.65, '#D4AF37');
  gradA.addColorStop(1, '#7D5713');

  const gradB = ctx.createLinearGradient(cx - 10, cy - 45, cx + 75, cy + 45);
  gradB.addColorStop(0, '#7D5713');
  gradB.addColorStop(0.4, '#D4AF37');
  gradB.addColorStop(0.7, '#FFF4CC');
  gradB.addColorStop(1, '#8E6619');

  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(cx - 28, cy, 38, 0, Math.PI * 2);
  ctx.strokeStyle = gradA;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx + 28, cy, 38, 0, Math.PI * 2);
  ctx.strokeStyle = gradB;
  ctx.stroke();

  // Interlock overlap arc
  ctx.beginPath();
  ctx.arc(cx - 28, cy, 38, -Math.PI * 0.35, -Math.PI * 0.05);
  ctx.strokeStyle = gradA;
  ctx.stroke();

  // Diamond solitaire
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#C89D3C';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx + 46, cy - 58);
  ctx.lineTo(cx + 58, cy - 46);
  ctx.lineTo(cx + 46, cy - 34);
  ctx.lineTo(cx + 34, cy - 46);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

export async function exportInvitationPng(
  shareUrl: string,
  data: WeddingConfig = WEDDING_DATA
): Promise<void> {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const width = 1200;
  const height = 1800;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context unavailable');
  }

  // Background Ivory Radial Parchment
  const bgGrad = ctx.createRadialGradient(
    width / 2,
    height * 0.42,
    80,
    width / 2,
    height / 2,
    height * 0.72
  );
  bgGrad.addColorStop(0, '#FFFDF7');
  bgGrad.addColorStop(0.65, '#FAF6EE');
  bgGrad.addColorStop(1, '#EFE5D3');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Outer & Inner Gold Foil Borders
  ctx.strokeStyle = '#B88A36';
  ctx.lineWidth = 3;
  ctx.strokeRect(48, 48, width - 96, height - 96);

  ctx.strokeStyle = 'rgba(184, 138, 54, 0.42)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(68, 68, width - 136, height - 136);

  // Corner Ornaments
  drawCornerOrnament(ctx, 84, 84, 1, 1);
  drawCornerOrnament(ctx, width - 84, 84, -1, 1);
  drawCornerOrnament(ctx, 84, height - 84, 1, -1);
  drawCornerOrnament(ctx, width - 84, height - 84, -1, -1);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.direction = 'rtl';

  // Gold gradient for display typography
  const goldTextGrad = ctx.createLinearGradient(320, 0, 880, 0);
  goldTextGrad.addColorStop(0, '#8C6418');
  goldTextGrad.addColorStop(0.35, '#C89D3C');
  goldTextGrad.addColorStop(0.5, '#E4C776');
  goldTextGrad.addColorStop(0.7, '#B5892D');
  goldTextGrad.addColorStop(1, '#7D5713');

  // Bismillah
  ctx.fillStyle = goldTextGrad;
  ctx.font = '700 46px "Amiri", serif';
  ctx.fillText(data.bismillah, width / 2, 220);

  // Horizontal ornamental line
  ctx.strokeStyle = 'rgba(184, 138, 54, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 220, 290);
  ctx.lineTo(width / 2 + 220, 290);
  ctx.stroke();

  // Kurdish Intro & Body
  ctx.fillStyle = '#4A3F33';
  ctx.font = '500 34px "Vazirmatn", sans-serif';
  ctx.fillText(data.invitationIntro, width / 2, 385);

  ctx.fillStyle = '#1C1712';
  ctx.font = '600 36px "Vazirmatn", sans-serif';
  ctx.fillText(data.invitationBody, width / 2, 465);

  // Interlocking Wedding Rings
  drawRings(ctx, width / 2, 625);

  // Couple Names in 3D Gold
  ctx.save();
  ctx.shadowColor = 'rgba(155, 116, 36, 0.25)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 4;
  ctx.fillStyle = goldTextGrad;
  ctx.font = '700 84px "Amiri", serif';
  ctx.fillText(data.coupleDisplayKu, width / 2, 795);
  ctx.restore();

  // Closing line
  ctx.fillStyle = '#4A3F33';
  ctx.font = '500 32px "Vazirmatn", sans-serif';
  ctx.fillText(data.invitationClosing, width / 2, 905);

  // Divider above details
  ctx.strokeStyle = 'rgba(184, 138, 54, 0.4)';
  ctx.beginPath();
  ctx.moveTo(180, 995);
  ctx.lineTo(width - 180, 995);
  ctx.stroke();

  // Event details box
  ctx.fillStyle = '#7A6B58';
  ctx.font = '500 26px "Vazirmatn", sans-serif';
  ctx.fillText('بەروار و کاتی ئاهەنگ', width / 2, 1065);

  ctx.direction = 'ltr';
  ctx.fillStyle = '#1C1712';
  ctx.font = '700 44px "Cormorant Garamond", serif';
  ctx.fillText(
    `${data.dateDisplay}   ·   ${data.timeDisplay}`,
    width / 2,
    1130
  );

  ctx.direction = 'rtl';
  ctx.fillStyle = '#7A6B58';
  ctx.font = '500 26px "Vazirmatn", sans-serif';
  ctx.fillText('شوێنی ئاهەنگ', width / 2, 1225);

  ctx.fillStyle = '#1C1712';
  ctx.font = '700 40px "Vazirmatn", sans-serif';
  ctx.fillText(data.locationDisplay, width / 2, 1288);

  // Embed real QR Code
  const qrDataUrl = await QRCode.toDataURL(shareUrl, {
    width: 240,
    margin: 1,
    color: {
      dark: '#1C1712',
      light: '#FAF6EE',
    },
  });

  const qrImg = await new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = qrDataUrl;
  });

  const qrSize = 190;
  const qrX = width / 2 - qrSize / 2;
  const qrY = 1385;

  ctx.strokeStyle = 'rgba(184, 138, 54, 0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(qrX - 12, qrY - 12, qrSize + 24, qrSize + 24);
  ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize);

  ctx.fillStyle = '#6C5D4B';
  ctx.font = '500 22px "Vazirmatn", sans-serif';
  ctx.fillText('سکان بکە بۆ کردنەوەی بانگهێشتنامەی ئەلیکترۆنی', width / 2, 1635);

  ctx.fillStyle = goldTextGrad;
  ctx.font = '700 30px "Amiri", serif';
  ctx.fillText(data.coupleDisplayAr, width / 2, 1695);

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, 'image/png', 1.0)
  );
  if (!blob) {
    throw new Error('Failed to encode PNG image');
  }

  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = 'Ahmed-Sara-Wedding-Invitation.png';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(blobUrl), 2500);
}
