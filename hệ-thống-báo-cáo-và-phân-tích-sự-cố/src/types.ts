export enum ObjectGroup {
  PATIENT = "Người bệnh",
  VISITOR = "Người nhà/Khách đến thăm",
  STAFF = "Nhân viên y tế",
  INFRASTRUCTURE = "Trang thiết bị/Cơ sở hạ tầng"
}

export enum IncidentGroup {
  PROCEDURE = "Thực hiện quy trình kỹ thuật, thủ thuật chuyên môn",
  INFECTION = "Nhiễm khuẩn bệnh viện",
  MEDICATION = "Thuốc và dịch truyền",
  BLOOD = "Máu và các chế phẩm máu",
  EQUIPMENT = "Thiết bị y tế",
  BEHAVIOR = "Hành vi",
  ACCIDENT = "Tai nạn đối với người bệnh",
  INFRASTRUCTURE_FACILITY = "Hạ tầng cơ sở",
  ORGANIZATION = "Quản lý tổ chức và nguồn lực",
  ADMINISTRATION = "Hồ sơ, tài liệu, thủ tục hành chính",
  OTHER = "Khác"
}

export enum RiskLevel {
  NC0 = "NC0",
  NC1 = "NC1",
  NC2 = "NC2",
  NC3 = "NC3"
}

export enum SeverityLevel {
  A = "A",
  B = "B",
  C = "C",
  D = "D",
  E = "E",
  F = "F",
  G = "G",
  H = "H",
  I = "I"
}

export interface IncidentData {
  who: string;    // Ai liên quan
  what: string;   // Việc gì xảy ra
  where: string;  // Ở đâu
  when: string;   // Khi nào
  why: string;    // Tại sao (nhận định ban đầu)
  how: string;    // Như thế nào (diễn biến)
}

export interface FishboneData {
  effect: string;
  categories: {
    title: string;
    causes: string[];
  }[];
}

export interface AnalysisResult {
  synthesizedDescription: string;
  objectGroup: string;
  objectGroupReason: string;
  incidentGroup: string;
  incidentDetail: string;
  rootCauseType: string; // From the 5 specific categories
  rootCauseDetail: string; // If 'Khác', specify
  rootCauseAnalysis: string;
  severityLevel: SeverityLevel;
  riskLevel: RiskLevel;
  injuryDetail: string;
  organizationalImpact: string; // From the 7 specific categories
  organizationalImpactDetail: string; // If 'Khác', specify
  preventiveMeasures: string[];
  fishboneData: FishboneData;
  jciInsights?: string; // Insights based on JCI Edition 8
  patientSafetyGoals?: string; // Evaluation against 7 elements of Circular 19
}
