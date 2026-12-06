import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  Check,
  Copy,
  Download,
  FileCode2,
  QrCode,
  Share2,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useWeddingConfig } from '../context/WeddingConfigContext';
import { exportInvitationPng } from '../utils/exportInvitationPng';
import { exportInvitationHtml } from '../utils/exportInvitationHtml';

export const ShareAndKeepsakeSection: React.FC = () => {
  const { config, buildShareUrl, setIsCustomizerOpen } = useWeddingConfig();
  const shareUrl = buildShareUrl();

  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadStatus, setDownloadStatus] = useState<string | null>(null);
  const [qrModalOpen, setQrModalOpen] = useState(false);

  useEffect(() => {
    if (!shareUrl) return;
    let active = true;
    QRCode.toDataURL(shareUrl, {
      width: 320,
      margin: 2,
      color: {
        dark: '#1C1712',
        light: '#FAF6EE',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        // Fallback handled gracefully
      });
    return () => {
      active = false;
    };
  }, [shareUrl]);

  const whatsappMessage = [
    config.bismillah,
    `بانگهێشتنامەی هاوسەرگیریی ${config.coupleDisplayKu}`,
    `بەروار: ${config.dateDisplay} | کات: ${config.timeDisplay}`,
    `شوێن: ${config.locationDisplay}`,
    '',
    `بۆ بینینی بانگهێشتنامەکە سەردانی ئەم بەستەرە بکەن:`,
    shareUrl,
  ].join('\n');

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard denied fallback
    }
  };

  const handleDownloadPng = async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    setDownloadStatus(null);
    try {
      await exportInvitationPng(shareUrl, config);
      setDownloadStatus('بانگهێشتنامەکە بە سەرکەوتوویی وەک وێنەی PNG داگیرا.');
    } catch {
      setDownloadStatus('کێشەیەک لە دروستکردنی وێنەدا هەبوو، تکایە دووبارە هەوڵبدەوە.');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleDownloadHtml = async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    setDownloadStatus(null);
    try {
      await exportInvitationHtml(shareUrl, config);
      setDownloadStatus('فایلی HTMLی بانگهێشتنامەکە بە سەرکەوتوویی داگیرا.');
    } catch {
      setDownloadStatus('کێشەیەک لە دروستکردنی فایلی HTMLدا هەبوو.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <section id="share" className="py-12 sm:py-16 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto ivory-glass rounded-3xl p-7 sm:p-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Sharing & PNG Download Controls */}
          <div className="md:col-span-7 space-y-5 text-center md:text-right">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1712] text-balance">
              هاوبەشکردن و داگرتنی بانگهێشتنامە
            </h2>
            <p className="text-sm sm:text-base text-[#5C5144] leading-relaxed">
              دەتوانیت بانگهێشتنامەکە وەک وێنەی کوالیتی بەرز دابگریت یان لە ڕێگەی واتساپ و کۆدی QR بۆ خزم و دۆستانت بینێریت.
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
              <button
                type="button"
                onClick={handleDownloadPng}
                disabled={isDownloading}
                className="gold-foil-button min-h-[46px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl text-[#1A1308] font-semibold text-sm cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A36]"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {isDownloading
                    ? 'ئامادەکردنی وێنە...'
                    : 'داگرتنی بانگهێشتنامە (PNG)'}
                </span>
              </button>

              <button
                type="button"
                onClick={handleDownloadHtml}
                disabled={isDownloading}
                className="min-h-[46px] inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-[#FAF6EE] hover:bg-[#F3ECE0] text-[#1C1712] border border-[#B88A36]/35 font-semibold text-sm transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A36]"
              >
                <FileCode2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>داگرتنی فایلی HTML</span>
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[46px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-[#1C1712] hover:bg-[#2B231B] text-[#F3E5AB] border border-[#B88A36]/40 font-semibold text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A36]"
              >
                <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>ناردن لە ڕێگەی واتساپ</span>
              </a>

              <button
                type="button"
                onClick={handleCopyLink}
                className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#FAF6EE] hover:bg-[#F3ECE0] text-[#1C1712] border border-[#B88A36]/35 font-medium text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A36]"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                    <span>کۆپیکرا</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>کۆپیکردنی بەستەر</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsCustomizerOpen(true)}
                className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F3ECE0] hover:bg-[#EAE0CE] text-[#4A3519] border border-[#B88A36]/40 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A36]"
              >
                <SlidersHorizontal className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>دەستکاریکردنی بانگهێشتنامە</span>
              </button>
            </div>

            {downloadStatus && (
              <p
                role="status"
                className="text-sm font-medium text-[#7A591B] pt-1"
              >
                {downloadStatus}
              </p>
            )}
          </div>

          {/* QR Code Showcase Card */}
          <div className="md:col-span-5 flex flex-col items-center justify-center">
            <button
              type="button"
              onClick={() => setQrModalOpen(true)}
              className="group p-5 rounded-2xl bg-[#FAF6EE] border border-[#B88A36]/35 shadow-sm flex flex-col items-center gap-3 cursor-pointer hover:border-[#B88A36] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A36]"
              aria-label="گەورەکردنی کۆدی QR"
            >
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt="کۆدی QR بۆ کردنەوەی بانگهێشتنامە"
                  className="w-40 h-40 sm:w-44 sm:h-44 rounded-lg"
                />
              ) : (
                <div className="w-40 h-40 flex items-center justify-center">
                  <QrCode className="w-12 h-12 text-[#9B7424]" aria-hidden="true" />
                </div>
              )}
              <span className="text-xs sm:text-sm font-medium text-[#4A3F33] group-hover:text-[#9B7424]">
                سکان بکە بۆ کردنەوەی بانگهێشتنامە
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Enlarged QR Modal */}
      {qrModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="کۆدی QRی بانگهێشتنامە"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setQrModalOpen(false)}
        >
          <div
            className="relative bg-[#FAF6EE] border border-[#B88A36]/40 rounded-3xl p-8 max-w-sm w-full flex flex-col items-center text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQrModalOpen(false)}
              aria-label="داخستن"
              className="absolute top-4 left-4 w-10 h-10 rounded-full bg-[#EFE7D8] hover:bg-[#E5D8C0] text-[#1C1712] flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <p className="font-display text-2xl font-bold gold-text-3d mb-4">
              {config.coupleDisplayKu}
            </p>
            {qrDataUrl && (
              <img
                src={qrDataUrl}
                alt={`کۆدی QRی بانگهێشتنامەی ${config.coupleDisplayKu}`}
                className="w-60 h-60 rounded-xl border border-[#B88A36]/30 mb-4"
              />
            )}
            <p className="text-sm text-[#5C5144]">
              بە کامێرای مۆبایلەکەت سکان بکە بۆ کردنەوەی ڕاستەوخۆی بانگهێشتنامە
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
