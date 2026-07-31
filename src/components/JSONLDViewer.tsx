import React, { useState } from 'react';
import { Code, Copy, Check, FileJson } from 'lucide-react';
import { Work } from '../types';

interface JSONLDViewerProps {
  work: Work;
}

export const JSONLDViewer: React.FC<JSONLDViewerProps> = ({ work }) => {
  const [copied, setCopied] = useState(false);

  const baseUrl = window.location.origin;

  // Schema.org ImageObject / CreativeWork specification
  const schemaObj = {
    "@context": "https://schema.org/",
    "@type": "ImageObject",
    "name": work.title,
    "description": work.description,
    "contentUrl": work.originalUrl || work.watermarkedUrl,
    "thumbnailUrl": work.thumbnailUrl,
    "dateCreated": work.dateCreated,
    "datePublished": work.registeredAt,
    "identifier": work.registryNumber,
    "creditText": work.iptc.credit || work.creatorName,
    "copyrightNotice": work.copyrightNotice,
    "copyrightHolder": {
      "@type": "Person",
      "name": work.copyrightHolder
    },
    "creator": {
      "@type": "Person",
      "name": work.creatorName,
      "url": `${baseUrl}/@${work.creatorHandle}`,
      "sameAs": [
        `https://sigil-registry.com/@${work.creatorHandle}`
      ]
    },
    "license": work.xmp.webStatement || `${baseUrl}/registry/${work.registryNumber}`,
    "acquireLicensePage": `${baseUrl}/registry/${work.registryNumber}`,
    "usageInfo": `${baseUrl}/registry/${work.registryNumber}`,
    "keywords": work.iptc.keywords.join(", "),
    "fingerprints": {
      "@type": "PropertyValue",
      "propertyID": "SHA-256",
      "value": work.fingerprints.sha256
    },
    "perceptualHash": {
      "@type": "PropertyValue",
      "propertyID": "dHash",
      "value": work.fingerprints.dHash
    }
  };

  const jsonString = JSON.stringify(schemaObj, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden text-xs">
      <div className="flex items-center justify-between bg-slate-950 px-4 py-3 border-b border-slate-800">
        <div className="flex items-center space-x-2">
          <FileJson className="w-4 h-4 text-indigo-400" />
          <span className="font-mono font-bold text-slate-200">
            Schema.org JSON-LD (Machine-Readable Copyright)
          </span>
        </div>
        <button
          onClick={handleCopy}
          className="inline-flex items-center space-x-1.5 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-mono transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Đã Sao Chép JSON' : 'Sao Chép Code'}</span>
        </button>
      </div>

      <div className="p-4 bg-slate-950 font-mono text-[11px] text-slate-300 overflow-x-auto">
        <pre className="whitespace-pre-wrap leading-relaxed">
          {jsonString}
        </pre>
      </div>
      <div className="px-4 py-2 bg-slate-900 text-[10px] text-slate-500 border-t border-slate-800">
        Đoạn mã này tự động nhúng vào thẻ <code>&lt;script type="application/ld+json"&gt;</code> cho Google Images & Web Crawlers.
      </div>
    </div>
  );
};
