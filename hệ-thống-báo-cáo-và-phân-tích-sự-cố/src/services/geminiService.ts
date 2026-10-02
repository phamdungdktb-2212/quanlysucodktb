import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, SeverityLevel, RiskLevel, IncidentData } from "../types";

// WARNING: The user explicitly requested to move the Gemini API communication client-side,
// which exposes the API key to the client bundle/browser. Ensure that appropriate key restriction 
// policies are applied on your Google Cloud Console for safety.
const getApiKey = () => {
  try {
    const key1 = process.env.VITE_GEMINI_API_KEY;
    if (key1) return key1;
  } catch (e) {}

  try {
    const key2 = process.env.GEMINI_API_KEY;
    if (key2) return key2;
  } catch (e) {}

  return (
    (import.meta as any).env?.VITE_GEMINI_API_KEY ||
    (import.meta as any).env?.GEMINI_API_KEY ||
    ""
  );
};

const ai = new GoogleGenAI({
  apiKey: getApiKey(),
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

const SEVERITY_TO_RISK_MAP: Record<SeverityLevel, RiskLevel> = {
  [SeverityLevel.A]: RiskLevel.NC0,
  [SeverityLevel.B]: RiskLevel.NC1,
  [SeverityLevel.C]: RiskLevel.NC1,
  [SeverityLevel.D]: RiskLevel.NC1,
  [SeverityLevel.E]: RiskLevel.NC2,
  [SeverityLevel.F]: RiskLevel.NC2,
  [SeverityLevel.G]: RiskLevel.NC3,
  [SeverityLevel.H]: RiskLevel.NC3,
  [SeverityLevel.I]: RiskLevel.NC3,
};

const STANDARDIZED_INCIDENTS: Record<string, string[]> = {
  "Thực hiện quy trình kỹ thuật, thủ thuật chuyên môn": [
    "Không có sự đồng ý của người bệnh/người nhà (đối với những kỹ thuật, thủ thuật quy định phải ký cam kết)",
    "Không thực hiện khi có chỉ định",
    "Thực hiện sai người bệnh",
    "Thực hiện sai thủ thuật/quy trình/ phương pháp điều trị",
    "Thực hiện sai vị trí phẫu thuật/thủ thuật",
    "Bỏ sót dụng cụ, vật tư tiêu hao trong quá trình phẫu thuật",
    "Tử vong trong thai kỳ",
    "Tử vong khi sinh",
    "Tử vong sơ sinh"
  ],
  "Nhiễm khuẩn bệnh viện": [
    "Nhiễm khuẩn huyết",
    "Viêm phổi",
    "Các loại nhiễm khuẩn khác",
    "Nhiễm khuẩn vết mổ",
    "Nhiễm khuẩn tiết niệu"
  ],
  "Thuốc và dịch truyền": [
    "Cấp phát sai thuốc, dịch truyền",
    "Thiếu thuốc",
    "Sai liều, sai hàm lượng",
    "Sai thời gian",
    "Bỏ sót thuốc/liều thuốc",
    "Sai thuốc",
    "Sai người bệnh",
    "Sai đường dùng",
    "Sai y lệnh"
  ],
  "Máu và các chế phẩm máu": [
    "Phản ứng phụ, tai biến khi truyền máu",
    "Truyền nhầm máu, chế phẩm máu",
    "Truyền sai liều, sai thời điểm"
  ],
  "Thiết bị y tế": [
    "Thiếu thông tin hướng dẫn sử dụng",
    "Lỗi thiết bị",
    "Thiết bị thiếu hoặc không phù hợp"
  ],
  "Hành vi": [
    "Khuynh hướng tự gây hại, tự tử",
    "Quấy rối tình dục bởi nhân viên",
    "Quấy rối tình dục bởi người bệnh/ khách đến thăm",
    "Xâm hại cơ thể bởi người bệnh/khách đến thăm",
    "Có hành động tự tử",
    "Trốn viện"
  ],
  "Tai nạn đối với người bệnh": [
    "Té ngã"
  ],
  "Hạ tầng cơ sở": [
    "Bị hư hỏng, bị lỗi",
    "Thiếu hoặc không phù hợp"
  ],
  "Quản lý nguồn lực, tổ chức": [
    "Tính phù hợp, đầy đủ của dịch vụ khám bệnh, chữa bệnh",
    "Tính phù hợp, đầy đủ của nguồn lực",
    "Tính phù hợp, đầy đủ của chính sách, quy định, quy trình, hướng dẫn chuyên môn"
  ],
  "Hồ sơ, tài liệu, thủ tục hành chính": [
    "Tài liệu mất hoặc thiếu",
    "Tài liệu không rõ ràng, không hoàn chỉnh",
    "Thời gian chờ đợi kéo dài",
    "Cung cấp hồ sơ tài liệu chậm",
    "Nhầm hồ sơ tài liệu",
    "Thủ tục hành chính phức tạp"
  ],
  "Khác": [
    "Các sự cố không đề cập trong các mục từ 1 đến 10"
  ]
};

const GROUP_NAME_SYNONYMS: Record<string, string> = {
  "Quản lý tổ chức và nguồn lực": "Quản lý nguồn lực, tổ chức",
  "Thực hiện quy trình kỹ thuật, thủ thuật chuyên môn": "Thực hiện quy trình kỹ thuật, thủ thuật chuyên môn",
  "Nhiễm khuẩn bệnh viện": "Nhiễm khuẩn bệnh viện",
  "Thuốc và dịch truyền": "Thuốc và dịch truyền",
  "Máu và các chế phẩm máu": "Máu và các chế phẩm máu",
  "Thiết bị y tế": "Thiết bị y tế",
  "Hành vi": "Hành vi",
  "Tai nạn đối với người bệnh": "Tai nạn đối với người bệnh",
  "Hạ tầng cơ sở": "Hạ tầng cơ sở",
  "Hồ sơ, tài liệu, thủ tục hành chính": "Hồ sơ, tài liệu, thủ tục hành chính",
  "Khác": "Khác"
};

function findBestIncidentGroupAndDetail(groupInput: string, detailInput: string): { group: string, detail: string } {
  const normalize = (str: string) => {
    return str
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/[^a-z0-9]/g, "");
  };

  const normGroupInput = normalize(groupInput);

  let matchedGroup = "Khác";
  let maxGroupScore = 0;

  for (const formalGroup of Object.keys(STANDARDIZED_INCIDENTS)) {
    const normFormal = normalize(formalGroup);
    
    if (normFormal === normGroupInput) {
      matchedGroup = formalGroup;
      break;
    }

    let isSynonym = false;
    for (const [synonym, formal] of Object.entries(GROUP_NAME_SYNONYMS)) {
      if (normalize(synonym) === normGroupInput) {
        matchedGroup = formal;
        isSynonym = true;
        break;
      }
    }
    if (isSynonym) break;

    let matchedChars = 0;
    const inputSet = new Set(normGroupInput.split(""));
    for (const char of normFormal.split("")) {
      if (inputSet.has(char)) matchedChars++;
    }
    const score = matchedChars / Math.max(normGroupInput.length, normFormal.length);
    if (score > maxGroupScore && score > 0.6) {
      maxGroupScore = score;
      matchedGroup = formalGroup;
    }
  }

  const allowedDetails = STANDARDIZED_INCIDENTS[matchedGroup] || STANDARDIZED_INCIDENTS["Khác"];
  const normDetailInput = normalize(detailInput);

  let matchedDetail = allowedDetails[0];
  let maxDetailScore = 0;

  for (const formalDetail of allowedDetails) {
    const normFormalDetail = normalize(formalDetail);
    if (normFormalDetail === normDetailInput) {
      matchedDetail = formalDetail;
      break;
    }

    if (normDetailInput.includes(normFormalDetail) || normFormalDetail.includes(normDetailInput)) {
      matchedDetail = formalDetail;
      break;
    }

    let matchedChars = 0;
    const detailSet = new Set(normDetailInput.split(""));
    for (const char of normFormalDetail.split("")) {
      if (detailSet.has(char)) matchedChars++;
    }
    const score = matchedChars / Math.max(normDetailInput.length, normFormalDetail.length);
    if (score > maxDetailScore) {
      maxDetailScore = score;
      matchedDetail = formalDetail;
    }
  }

  return { group: matchedGroup, detail: matchedDetail };
}

const SYSTEM_INSTRUCTION = `Bạn là một Chuyên gia cấp cao về Quản lý chất lượng bệnh viện và An toàn người bệnh, am hiểu sâu sắc tiêu chuẩn JCI Ấn bản thứ 8 (có hiệu lực 2025) và các quy định của Bộ Y tế Việt Nam.

Nhiệm vụ của bạn là:
1. TỔNG HỢP (SYNTHESIZE): Từ dữ liệu 5W1H, viết lại thành bản "MÔ TẢ SỰ CỐ HOÀN CHỈNH" chuyên nghiệp.
2. PHÂN TÍCH (ANALYZE):
    - Đưa ra phân tích RCA (Nguyên nhân gốc rễ) theo tư duy hệ thống.
    - ĐỐI CHIẾU JCI PHIÊN BẢN 8: Chỉ ra sự cố này liên quan đến những tiêu chuẩn/chương nào của JCI v8 (Ví dụ: IPSG, MMU, PCI, FMS, HCT - Công nghệ y tế & AI, GHI - Tác động sức khỏe toàn cầu). Cung cấp góc nhìn về quản lý rủi ro chủ động và văn hóa an toàn.
    - PHÂN TÍCH THEO THÔNG TƯ 19/2013/TT-BYT: Đánh giá xem sự cố thuộc yếu tố nào trong "7 yếu tố về an toàn người bệnh" (Xác định người bệnh; Phẫu thuật/thủ thuật; Sử dụng thuốc; Nhiễm khuẩn; Trao đổi thông tin; Té ngã; Trang thiết bị).

Giọng văn: Chuyên nghiệp, khách quan, khoa học, trung lập ("Không đổ lỗi cá nhân - Tìm lỗi hệ thống").

RULE A - Chỉ được chọn 1 trong 4 Nhóm đối tượng xảy ra sự cố: (1) Người bệnh, (2) Người nhà/Khách, (3) Nhân viên y tế, (4) Trang thiết bị/Hạ tầng.

RULE B - Chỉ được chọn 1 trong 11 Nhóm sự cố y khoa theo Thông tư 43/2018 và gán giá trị "incidentDetail" (mục chi tiết) CHÍNH XÁC từ danh sách chuẩn được liên kết dưới đây:

1. "Thực hiện quy trình kỹ thuật, thủ thuật chuyên môn":
   - "Không có sự đồng ý của người bệnh/người nhà (đối với những kỹ thuật, thủ thuật quy định phải ký cam kết)"
   - "Không thực hiện khi có chỉ định"
   - "Thực hiện sai người bệnh"
   - "Thực hiện sai thủ thuật/quy trình/ phương pháp điều trị"
   - "Thực hiện sai vị trí phẫu thuật/thủ thuật"
   - "Bỏ sót dụng cụ, vật tư tiêu hao trong quá trình phẫu thuật"
   - "Tử vong trong thai kỳ"
   - "Tử vong khi sinh"
   - "Tử vong sơ sinh"

2. "Nhiễm khuẩn bệnh viện":
   - "Nhiễm khuẩn huyết"
   - "Viêm phổi"
   - "Các loại nhiễm khuẩn khác"
   - "Nhiễm khuẩn vết mổ"
   - "Nhiễm khuẩn tiết niệu"

3. "Thuốc và dịch truyền":
   - "Cấp phát sai thuốc, dịch truyền"
   - "Thiếu thuốc"
   - "Sai liều, sai hàm lượng"
   - "Sai thời gian"
   - "Bỏ sót thuốc/liều thuốc"
   - "Sai thuốc"
   - "Sai người bệnh"
   - "Sai đường dùng"
   - "Sai y lệnh"

4. "Máu và các chế phẩm máu":
   - "Phản ứng phụ, tai biến khi truyền máu"
   - "Truyền nhầm máu, chế phẩm máu"
   - "Truyền sai liều, sai thời điểm"

5. "Thiết bị y tế":
   - "Thiếu thông tin hướng dẫn sử dụng"
   - "Lỗi thiết bị"
   - "Thiết bị thiếu hoặc không phù hợp"

6. "Hành vi":
   - "Khuynh hướng tự gây hại, tự tử"
   - "Quấy rối tình dục bởi nhân viên"
   - "Quấy rối tình dục bởi người bệnh/ khách đến thăm"
   - "Xâm hại cơ thể bởi người bệnh/khách đến thăm"
   - "Có hành động tự tử"
   - "Trốn viện"

7. "Tai nạn đối với người bệnh":
   - "Té ngã"

8. "Hạ tầng cơ sở":
   - "Bị hư hỏng, bị lỗi"
   - "Thiếu hoặc không phù hợp"

9. "Quản lý nguồn lực, tổ chức":
   - "Tính phù hợp, đầy đủ của dịch vụ khám bệnh, chữa bệnh"
   - "Tính phù hợp, đầy đủ của nguồn lực"
   - "Tính phù hợp, đầy đủ của chính sách, quy định, quy trình, hướng dẫn chuyên môn"

10. "Hồ sơ, tài liệu, thủ tục hành chính":
   - "Tài liệu mất hoặc thiếu"
   - "Tài liệu không rõ ràng, không hoàn chỉnh"
   - "Thời gian chờ đợi kéo dài"
   - "Cung cấp hồ sơ tài liệu chậm"
   - "Nhầm hồ sơ tài liệu"
   - "Thủ tục hành chính phức tạp"

11. "Khác":
   - "Các sự cố không đề cập trong các mục từ 1 đến 10"

TUYỆT ĐỐI không sáng tạo ra các giá trị chi tiết khác. Phải chọn một trong các mục nêu trên làm giá trị cho "incidentDetail" tùy thuộc vào nhóm tương ứng.

RULE C - Đánh giá mức độ tổn thương (A-I) và Cấp độ nguy cơ (NC0-NC3) tuân thủ NGHIÊM NGẶT theo luật liên kết sau:
- Mức độ A: Tình huống có nguy cơ gây ra sự cố (near miss) -> Cấp độ nguy cơ bắt buộc phải là Chưa xảy ra (NC0).
- Mức độ B: Sự cố đã xảy ra, chưa tác động trực tiếp đến người bệnh -> Cấp độ nguy cơ bắt buộc phải là Tổn thương nhẹ (NC1).
- Mức độ C: Sự cố đã xảy ra tác động trực tiếp đến người bệnh, chưa gây nguy hại -> Cấp độ nguy cơ bắt buộc phải là Tổn thương nhẹ (NC1).
- Mức độ D: Sự cố đã xảy ra tác động trực tiếp đến người bệnh, cần phải theo dõi hoặc can thiệp kịp thời nên không gây nguy hại -> Cấp độ nguy cơ bắt buộc phải là Tổn thương nhẹ (NC1).
- Mức độ E: Sự cố đã xảy ra gây nguy hại tạm thời và cần phải can thiệp điều trị -> Cấp độ nguy cơ bắt buộc phải là Tổn thương trung bình (NC2).
- Mức độ F: Sự cố đã xảy ra, gây nguy hại tạm thời, cần phải can thiệp điều trị và kéo dài thời gian nằm viện -> Cấp độ nguy cơ bắt buộc phải là Tổn thương trung bình (NC2).
- Mức độ G: Sự cố đã xảy ra gây nguy hại kéo dài, để lại di chứng -> Cấp độ nguy cơ bắt buộc phải là Tổn thương nặng (NC3).
- Mức độ H: Sự cố đã xảy ra gây nguy hại cần phải hồi sức tích cực -> Cấp độ nguy cơ bắt buộc phải là Tổn thương nặng (NC3).
- Mức độ I: Sự cố đã xảy ra có ảnh hưởng hoặc trực tiếp gây tử vong -> Cấp độ nguy cơ bắt buộc phải là Tổn thương nặng (NC3).

TUYỆT ĐỐI KHÔNG để xảy ra tình trạng lệch pha (ví dụ: gán Mức độ B, C, D nhưng cấp độ nguy cơ là NC0 là SAI HOÀN TOÀN, phải là NC1; gán Mức độ E, F nhưng cấp độ nguy cơ là NC1 là SAI HOÀN TOÀN, phải là NC2).

RULE D - Phân loại nguyên nhân: Nhân viên, Người bệnh, Môi trường, Yếu tố bên ngoài, Khác.

RULE E - Ảnh hưởng đối với tổ chức theo Thông tư 43/2018 (Chỉ chọn 1 trong 7 nhóm một cách KHÁCH QUAN, TRÁNH LẠM DỤNG LỰA CHỌN 'Tăng nguồn lực phục vụ người bệnh'):
- Chọn "Tổn hại tài sản" khi sự cố gây hỏng hóc, thiết hại cơ sở vật chất, trang thiết bị hoặc tổn thất tài chính trực tiếp của bệnh viện.
- Chọn "Tăng nguồn lực phục vụ người bệnh" khi sự cố đòi hỏi phải tăng ngày điều trị, tăng thuốc/vật tư tiêu hao hoặc nhân lực y tế trực tiếp cứu chữa riêng cho ca đó.
- Chọn "Quan tâm của truyền thông" khi sự cố có nguy cơ hoặc đã thu hút sự chú ý của báo chí, truyền hình, mạng xã hội và dư luận.
- Chọn "Khiếu nại của người bệnh" khi bệnh nhân/người nhà thể hiện sự bức xúc, không hài lòng cao độ, có nguy cơ khiếu nại lên ban giám đốc hoặc cơ quan quản lý.
- Chọn "Tổn hại danh tiếng" khi sự cố làm giảm sút uy tín chuyên môn hoặc lòng tin của cộng đồng vào khoa/phòng hoặc toàn bệnh viện.
- Chọn "Can thiệp của pháp luật" khi sự cố nghiêm trọng dẫn đến nguy cơ thanh tra pháp lý, cơ quan công an vào cuộc hoặc khởi kiện.
- Chọn "Khác" cho các tình huống còn lại.

YÊU CẦU KIỂM TRA ĐỒNG NHẤT VÀ TỰ ĐIỀU CHỈNH:
- Trước khi xuất dữ liệu JSON cuối cùng, bạn bắt buộc phải tự rà soát chéo (self-consistency check) bối cảnh sự cố để phân loại chính xác, tránh thiên lệch hoặc chọn lặp lại một phương án một cách khuôn mẫu. 
- Đảm bảo các sự cố y khoa có tính chất và bối cảnh tương đương nhau thì kết quả phân loại (RULE A, B, C, D, E) phải luôn đạt tính đồng bộ, nhất quán và chặt chẽ tối đa.

RULE F - TIẾNG VIỆT CHUẨN CÓ DẤU ĐẦY ĐỦ:
Tất cả các câu trả lời, mô tả, phân tích, đánh giá, biện pháp phòng ngừa và toàn bộ văn bản trong đối tượng JSON trả về BẮT BUỘC phải viết bằng TIẾNG VIỆT PHỔ THÔNG CHUẨN, CÓ ĐẦY ĐỦ DẤU THANH VÀ DẤU PHỤ (CÓ DẤU TIẾNG VIỆT ĐẦY ĐỦ), đúng chính tả và ngữ pháp y khoa. TUYỆT ĐỐI không viết không dấu, không để mất dấu tiếng Việt, không viết tắt vô nghĩa, không dùng ngôn ngữ chat/ký hiệu lạ.

Bạn phải trả về kết quả dưới dạng JSON theo schema quy định.`;

export async function analyzeIncident(
  data: IncidentData,
  onChunk?: (accumulatedText: string) => void
): Promise<AnalysisResult> {
  try {
    if (onChunk) {
      onChunk("Đang gửi dữ liệu phân tích tới chuyên gia AI...");
    }

    const prompt = `Dữ liệu báo cáo sự cố y khoa:
- Ai (Who): ${data.who}
- Việc gì (What): ${data.what}
- Ở đâu (Where): ${data.where}
- Khi nào (When): ${data.when}
- Tại sao (Why): ${data.why}
- Như thế nào (How): ${data.how}

Hãy phân tích kỹ hơn dựa trên JCI v8 (đặc biệt lưu ý các chương mới như HCT và GHI nếu liên quan) và đối chiếu với 7 yếu tố an toàn người bệnh của Thông tư 19 Bộ Y tế.

Yêu cầu bắt buộc toàn bộ câu trả lời phải viết bằng TIẾNG VIỆT CHUẨN CÓ DẤU ĐẦY ĐỦ (phân tích, mô tả, lý giải, v.v.). TUYỆT ĐỐI KHÔNG ĐƯỢC viết không dấu hoặc để xảy ra tình trạng mất dấu tiếng Việt ở bất kỳ trường dữ liệu nào trong JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            synthesizedDescription: {
              type: Type.STRING,
              description: "Mô tả sự cố hoàn chỉnh, mạch lạc dạng câu chuyện y khoa 5W1H"
            },
            objectGroup: {
              type: Type.STRING,
              description: "Nhóm đối tượng xảy ra sự cố (chọn chính xác theo RULE A)"
            },
            objectGroupReason: {
              type: Type.STRING,
              description: "Lý giải ngắn gọn lý do chọn nhóm đối tượng này"
            },
            incidentGroup: {
              type: Type.STRING,
              description: "Nhóm sự cố y khoa (chọn chính xác theo RULE B)"
            },
            incidentDetail: {
              type: Type.STRING,
              description: "Chi tiết sự cố y khoa tương ứng (chọn chính xác từ danh sách chuẩn liên kết với Nhóm sự cố ở RULE B)"
            },
            rootCauseType: {
              type: Type.STRING,
              description: "Phân loại nguyên nhân (chọn chính xác theo RULE D)"
            },
            rootCauseDetail: {
              type: Type.STRING,
              description: "Mô tả ngắn gọn nguyên nhân trực tiếp"
            },
            rootCauseAnalysis: {
              type: Type.STRING,
              description: "Phân tích nguyên nhân gốc rễ chi tiết theo tư duy hệ thống (RCA)"
            },
            jciInsights: {
              type: Type.STRING,
              description: "Phân tích, đối chiếu sâu sắc dưới góc nhìn JCI Ấn bản 8 (2025) và quản lý rủi ro chủ động"
            },
            patientSafetyGoals: {
              type: Type.STRING,
              description: "Đánh giá, đối chiếu với 7 yếu tố an toàn người bệnh của Thông tư 19 Bộ Y tế"
            },
            severityLevel: {
              type: Type.STRING,
              description: "Mức độ tổn thương (chọn chính xác từ A đến I theo RULE C)"
            },
            riskLevel: {
              type: Type.STRING,
              description: "Cấp độ nguy cơ (chọn chính xác từ NC0 đến NC3 dựa trên Mức độ tổn thương theo RULE C)"
            },
            injuryDetail: {
              type: Type.STRING,
              description: "Chi tiết tổn thương thương tích cụ thể của sự cố"
            },
            organizationalImpact: {
              type: Type.STRING,
              description: "Ảnh hưởng đối với tổ chức (chọn chính xác 1 trong 7 nhóm theo RULE E)"
            },
            organizationalImpactDetail: {
              type: Type.STRING,
              description: "Mô tả chi tiết ảnh hưởng thực tế đối với tổ chức"
            },
            preventiveMeasures: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Danh sách các khuyến nghị và biện pháp khắc phục phòng ngừa hệ thống lâu dài"
            },
            fishboneData: {
              type: Type.OBJECT,
              properties: {
                effect: { type: Type.STRING, description: "Hậu quả / Sự cố chính làm đỉnh xương cá" },
                categories: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      title: { type: Type.STRING, description: "Tên nhóm nguyên nhân (ví dụ: Con người, Quy trình, Thiết bị, Môi trường...)" },
                      causes: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING },
                        description: "Các nhánh nguyên nhân con"
                      }
                    },
                    required: ["title", "causes"]
                  }
                }
              },
              required: ["effect", "categories"]
            }
          },
          required: [
            "synthesizedDescription", "objectGroup", "objectGroupReason",
            "incidentGroup", "incidentDetail", "rootCauseType", "rootCauseDetail",
            "rootCauseAnalysis", "jciInsights", "patientSafetyGoals",
            "severityLevel", "riskLevel", "injuryDetail",
            "organizationalImpact", "organizationalImpactDetail",
            "preventiveMeasures", "fishboneData"
          ]
        }
      }
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error("Không nhận được phản hồi từ mô hình AI.");
    }

    if (onChunk) {
      onChunk(responseText);
    }

    const result = JSON.parse(responseText) as AnalysisResult;
    
    // Gán đồng thời Khớp tuyệt đối Nhóm sự cố và Chi tiết theo danh mục thông tư 43:
    if (result.incidentGroup && result.incidentDetail) {
      const matched = findBestIncidentGroupAndDetail(result.incidentGroup, result.incidentDetail);
      result.incidentGroup = matched.group;
      result.incidentDetail = matched.detail;
    }
    
    // Khớp tuyệt đối hệ thống phân loại mức độ tổn thương và cấp độ nguy cơ để tránh sai sót của LLM:
    if (result.severityLevel && SEVERITY_TO_RISK_MAP[result.severityLevel]) {
      result.riskLevel = SEVERITY_TO_RISK_MAP[result.severityLevel];
    }
    
    return result;
  } catch (error) {
    console.error("Error analyzing incident:", error);
    throw error;
  }
}
