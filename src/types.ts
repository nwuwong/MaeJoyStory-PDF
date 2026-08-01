export interface PdfBook {
  id: string;
  bookNumber: number;
  title: string;
  category: string;
  pageCount: number;
  fileSizeMb: number;
  thumbnailUrl?: string;
  themeColor: string;
  description?: string;
  customPdfUrl?: string; // If user uploaded their own custom file
  tags: string[];
}

export interface PackageConfig {
  packageName: string; // e.g. "โปร 2 · ครบ 50 เล่ม"
  packageSubtitle: string; // e.g. "ได้รับทั้งหมด 50 ไฟล์"
  noticePcText: string;
  noticeShopText: string;
  allowAdminEdit: boolean;
  zipFilename: string;
}

export type CategoryFilter = 'ทั้งหมด' | 'ไดโนเสาร์' | 'สัตว์และธรรมชาติ' | 'การเรียนรู้ & ก-ฮ' | 'การ์ตูน & แฟนตาซี' | 'ยานพาหนะ & อาชีพ';
