import { 
  Document, 
  Packer, 
  Paragraph, 
  TextRun, 
  HeadingLevel, 
  ImageRun, 
  Table, 
  TableRow, 
  TableCell, 
  WidthType, 
  BorderStyle,
  AlignmentType,
  PageNumber,
  NumberFormat,
  Footer,
  Header
} from "docx";
import { saveAs } from "file-saver";
import { AnalysisResult } from "../types";

export async function exportToWord(result: AnalysisResult, fishboneImageBase64?: string) {
  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            size: {
              width: 11906, // A4 width
              height: 16838, // A4 height
            },
            margin: {
              top: 1440, // 2.54cm
              right: 1440,
              bottom: 1440,
              left: 1440,
            },
          },
        },
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    text: "BÁO CÁO PHÂN TÍCH SỰ CỐ Y KHOA (AI-ASSISTED)",
                    bold: true,
                    size: 20,
                    color: "666666",
                  }),
                ],
                alignment: AlignmentType.RIGHT,
              }),
            ],
          }),
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    text: "Trang ",
                    size: 18,
                  }),
                  new TextRun({
                    children: [PageNumber.CURRENT],
                  }),
                  new TextRun({
                    text: " / ",
                    size: 18,
                  }),
                  new TextRun({
                    children: [PageNumber.TOTAL_PAGES],
                  }),
                ],
                alignment: AlignmentType.CENTER,
              }),
            ],
          }),
        },
        children: [
          // Tiêu đề báo cáo
          new Paragraph({
            text: "BÁO CÁO KẾT QUẢ PHÂN TÍCH RCA & QUẢN LÝ RỦI RO",
            heading: HeadingLevel.HEADING_1,
            alignment: AlignmentType.CENTER,
            spacing: { after: 400 },
          }),

          // 1. Tổng hợp mô tả sự cố
          new Paragraph({
            text: "1. TỔNG HỢP MÔ TẢ SỰ CỐ",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 400, after: 200 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: result.synthesizedDescription,
                size: 24,
              }),
            ],
            alignment: AlignmentType.JUSTIFIED,
            spacing: { after: 200 },
          }),

          // 2. Phân loại sự cố
          new Paragraph({
            text: "2. PHÂN LOẠI VÀ ĐÁNH GIÁ NGUY CƠ",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 400, after: 200 },
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              createTableRow("Nhóm đối tượng", result.objectGroup),
              createTableRow("Nhóm sự cố", result.incidentGroup),
              createTableRow("Loại lỗi cụ thể", result.incidentDetail),
              createTableRow("Mức độ tổn thương", `${result.severityLevel} - ${result.injuryDetail}`),
              createTableRow("Phân nhóm nguy cơ", result.riskLevel),
            ],
          }),

          // 3. Phân tích nguyên nhân gốc rễ (RCA)
          new Paragraph({
            text: "3. PHÂN TÍCH NGUYÊN NHÂN GỐC RỄ (RCA) HỆ THỐNG",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 400, after: 200 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: result.rootCauseAnalysis,
                size: 24,
              }),
            ],
            alignment: AlignmentType.JUSTIFIED,
            spacing: { after: 200 },
          }),

          // Hình ảnh biểu đồ xương cá
          ...(fishboneImageBase64 ? [
            new Paragraph({
              text: "Biểu đồ Xương cá (Ishikawa Diagram):",
              heading: HeadingLevel.HEADING_3,
              spacing: { before: 200, after: 200 },
            }),
            new Paragraph({
              children: [
                new ImageRun({
                  data: base64ToUint8Array(fishboneImageBase64),
                  transformation: {
                    width: 600,
                    height: 350,
                  },
                  type: "png",
                }),
              ],
              alignment: AlignmentType.CENTER,
            })
          ] : []),

          // 4. Đối chiếu tiêu chuẩn JCI 8
          new Paragraph({
            text: "4. ĐỐI CHIẾU TIÊU CHUẨN JCI (ẤN BẢN THỨ 8)",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 400, after: 200 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: result.jciInsights || "Chưa có thông tin",
                size: 24,
                italics: true,
              }),
            ],
            alignment: AlignmentType.JUSTIFIED,
            spacing: { after: 200 },
          }),

          // 5. Đánh giá theo Thông tư 19/2013/TT-BYT
          new Paragraph({
            text: "5. ĐÁNH GIÁ THEO 7 YẾU TỐ AN TOÀN NGƯỜI BỆNH (TT 19/2013-BYT)",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 400, after: 200 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: result.patientSafetyGoals || "Chưa có thông tin",
                size: 24,
              }),
            ],
            alignment: AlignmentType.JUSTIFIED,
            spacing: { after: 200 },
          }),

          // 6. Ảnh hưởng đối với tổ chức
          new Paragraph({
            text: "6. ẢNH HƯỞNG ĐỐI VỚI TỔ CHỨC",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 400, after: 200 },
          }),
          createListParagraph(`${result.organizationalImpact}: ${result.organizationalImpactDetail || "Không có ghi chú thêm"}`),

          // 7. Giải pháp rào chắn hệ thống
          new Paragraph({
            text: "7. GIẢI PHÁP RÀO CHẮN HỆ THỐNG ĐỀ XUẤT",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 400, after: 200 },
          }),
          ...result.preventiveMeasures.map((measure, index) => 
            new Paragraph({
              children: [
                new TextRun({
                  text: `${index + 1}. ${measure}`,
                  size: 24,
                }),
              ],
              spacing: { before: 100 },
              indent: { left: 400 },
            })
          ),

          // Chữ ký
          new Paragraph({
            children: [
              new TextRun({
                text: `Ngày lập báo cáo: ${new Date().toLocaleDateString("vi-VN")}`,
                size: 20,
              }),
            ],
            alignment: AlignmentType.RIGHT,
            spacing: { before: 600 },
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            borders: {
              top: { style: BorderStyle.NONE },
              bottom: { style: BorderStyle.NONE },
              left: { style: BorderStyle.NONE },
              right: { style: BorderStyle.NONE },
              insideHorizontal: { style: BorderStyle.NONE },
              insideVertical: { style: BorderStyle.NONE },
            },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    children: [new Paragraph({ 
                      children: [new TextRun({ text: "Người phê duyệt", bold: true })],
                      alignment: AlignmentType.CENTER
                    })],
                  }),
                  new TableCell({
                    children: [new Paragraph({ 
                      children: [new TextRun({ text: "Người lập báo cáo", bold: true })],
                      alignment: AlignmentType.CENTER
                    })],
                  }),
                ],
              }),
            ],
          }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, `Bao_cao_Su_co_Y_khoa_${new Date().getTime()}.docx`);
}

function base64ToUint8Array(base64: string) {
  const binaryString = window.atob(base64.split(',')[1]);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

function createTableRow(label: string, value: string) {
  return new TableRow({
    children: [
      new TableCell({
        children: [new Paragraph({ 
          children: [new TextRun({ text: label, bold: true })] 
        })],
        width: { size: 40, type: WidthType.PERCENTAGE },
      }),
      new TableCell({
        children: [new Paragraph({ text: value })],
        width: { size: 60, type: WidthType.PERCENTAGE },
      }),
    ],
  });
}

function createListParagraph(text: string) {
  return new Paragraph({
    children: [
      new TextRun({
        text: `• ${text}`,
        size: 24,
      }),
    ],
    spacing: { before: 100 },
  });
}
