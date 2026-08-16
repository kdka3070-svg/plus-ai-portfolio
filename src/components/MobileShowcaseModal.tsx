import React, { useState } from 'react';
import { X, Download, Smartphone, Sparkles, CheckCircle2, Eye, Share2 } from 'lucide-react';
import mobileShowcaseImg from '../assets/images/mobile_site_showcase_1786861575974.jpg';

interface MobileShowcaseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileShowcaseModal: React.FC<MobileShowcaseModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = mobileShowcaseImg;
    link.download = '加点AI-珈宁-手机端展示海报.jpg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative bg-[#FFFBF0] border-3 border-[#2D3436] rounded-3xl w-full max-w-2xl max-h-[92vh] overflow-hidden shadow-sticker-lg flex flex-col animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b-2 border-[#2D3436] bg-white">
          <div className="flex items-center gap-2">
            <span className="bg-[#6C5CE7] text-white p-1.5 rounded-xl border border-black shadow-sticker-sm">
              <Smartphone className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-heading font-black text-lg text-[#2D3436]">
                加点AI · 手机端专属展示海报
              </h3>
              <p className="text-[11px] text-gray-500 font-medium">
                标准 9:16 手机全屏尺寸，适合朋友圈、小红书及个人主页展示
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-gray-100 hover:bg-gray-200 border-2 border-black flex items-center justify-center text-[#2D3436] font-bold transition-transform active:scale-90 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex flex-col md:flex-row items-center gap-6 justify-center">
          {/* Image Container with phone bezel look */}
          <div className="relative group">
            <div className="w-64 sm:w-72 rounded-[2rem] p-2 bg-[#2D3436] shadow-2xl border-2 border-black transform group-hover:scale-[1.02] transition-transform duration-300">
              <div className="relative rounded-[1.6rem] overflow-hidden bg-black aspect-[9/16]">
                <img
                  src={mobileShowcaseImg}
                  alt="加点AI 手机端展示海报"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="absolute -top-3 -right-3 bg-yellow-300 text-[#2D3436] text-[11px] font-black px-3 py-1 rounded-full border-2 border-black shadow-sticker-sm transform rotate-6">
              ✨ 9:16 高清
            </div>
          </div>

          {/* Details & Actions */}
          <div className="flex-1 space-y-4 text-left w-full">
            <div className="bg-white border-2 border-black rounded-2xl p-4 shadow-sticker-sm space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-black text-[#6C5CE7]">
                <Sparkles className="w-4 h-4" />
                <span>页面亮点特色</span>
              </div>
              <ul className="text-xs text-[#2D3436] space-y-1.5 font-medium">
                <li className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#00B894] shrink-0 mt-0.5" />
                  <span>加点AI 品牌手绘贴纸设计风格</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#00B894] shrink-0 mt-0.5" />
                  <span>“嘿你好伙伴，我是珈宁” 醒目问候</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#00B894] shrink-0 mt-0.5" />
                  <span>AI办公提效与艺术设计美感融合</span>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5 pt-2">
              <button
                onClick={handleDownload}
                className="w-full bg-[#00B894] hover:bg-[#00A383] text-white py-3 px-4 rounded-xl border-2 border-black font-black text-sm shadow-sticker hover:shadow-sticker-lg transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
              >
                <Download className="w-4 h-4" />
                下载保存高清手机海报 (JPG)
              </button>

              <button
                onClick={handleCopyLink}
                className="w-full bg-white hover:bg-gray-50 text-[#2D3436] py-2.5 px-4 rounded-xl border-2 border-black font-bold text-xs shadow-sticker-sm transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
              >
                <Share2 className="w-4 h-4 text-[#6C5CE7]" />
                {copied ? '✅ 网站链接已复制到剪贴板！' : '复制网站链接分享给好友'}
              </button>
            </div>
            
            <p className="text-[11px] text-gray-500 text-center">
              💡 手机端也可长按图片直接存储到手机相册
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
