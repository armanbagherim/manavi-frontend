"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Download,
  FileText,
  FileVideo,
  FileAudio,
  FileImage,
} from "lucide-react";
import { MarketplaceProductDetail } from "@/types/marketplace";
import Link from "next/link";

interface ProductDownloadSectionProps {
  product: MarketplaceProductDetail;
}

const getFileFormatIcon = (fileFormat: string | null) => {
  if (!fileFormat) return <FileText className="size-6 text-gray-600" />;

  const format = fileFormat.toLowerCase();

  if (
    format.includes("pdf") ||
    format.includes("doc") ||
    format.includes("txt")
  ) {
    return <FileText className="size-6 text-blue-600" />;
  } else if (
    format.includes("mp4") ||
    format.includes("avi") ||
    format.includes("mov")
  ) {
    return <FileVideo className="size-6 text-red-600" />;
  } else if (
    format.includes("mp3") ||
    format.includes("wav") ||
    format.includes("aac")
  ) {
    return <FileAudio className="size-6 text-green-600" />;
  } else if (
    format.includes("jpg") ||
    format.includes("png") ||
    format.includes("gif")
  ) {
    return <FileImage className="size-6 text-purple-600" />;
  } else {
    return <FileText className="size-6 text-gray-600" />;
  }
};

const handleDownload = (downloadUrl: string | null, fileName: string) => {
  if (!downloadUrl) {
    console.error("Download URL is not available");
    return;
  }

  try {
    // Method 1: Create a visible download link with download attribute
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = fileName;
    link.textContent = "Download File";
    link.style.position = "fixed";
    link.style.top = "-1000px";
    link.style.left = "-1000px";
    link.style.zIndex = "-1000";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (error) {
    console.error("Download link failed:", error);

    // Method 2: Try with a different approach - create a form submission
    try {
      const form = document.createElement("form");
      form.method = "GET";
      form.action = downloadUrl;
      form.target = "_blank";
      form.style.display = "none";

      document.body.appendChild(form);
      form.submit();
      document.body.removeChild(form);
    } catch (formError) {
      console.error("Form submission failed:", formError);

      // Method 3: Direct window open
      window.open(downloadUrl, "_blank", "noopener,noreferrer");
    }
  }
};

export const ProductDownloadSection: React.FC<ProductDownloadSectionProps> = ({
  product,
}) => {
  // Check if user has bought the product and has access to download
  const hasBought = product.has_bought;
  const hasAccess = product.has_access;

  if (!hasBought || !hasAccess) {
    return null;
  }

  return (
    <Card className="lg:self-end p-3 border border-accent rounded-xl bg-transparent lg:w-md">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          {getFileFormatIcon(product.file_format)}
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 truncate">
            {product.title}
          </h3>
        </div>

        <Button
          disabled={!product.download_file}
          className="w-full sm:w-auto px-6 sm:px-8 min-w-32"
        >
          <Link
            href={product.download_file || ""}
            className="flex items-center gap-2"
            download={`${product.title}.${product.file_format || "file"}`}
          >
            <Download className="w-4 h-4" />
            دانلود
          </Link>
        </Button>
      </div>
    </Card>
  );
};
