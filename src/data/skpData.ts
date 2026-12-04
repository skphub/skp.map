import {
  BuildingInfo,
  ComputedRoute,
  RoadEdge,
  RoadNode,
  RouteStep,
  ZoneId,
  ZoneInfo,
} from '../types/map';

export const SKP_BOUNDARY_POLYGON: [number, number][] = [
  [-60, -78],
  [-12, -88],
  [22, -72],
  [66, -50],
  [78, -24],
  [70, 18],
  [60, 62],
  [36, 72],
  [-8, 77],
  [-55, 78],
  [-88, 77],
  [-90, 56],
  [-74, 6],
  [-63, -46],
  [-60, -78],
];

export const BUILDINGS: BuildingInfo[] = [
  {
    id: 1,
    nameTh: 'อาคาร Visionarium',
    nameEn: 'Visionarium Building',
    shortName: '1. Visionarium',
    zones: ['C'],
    position: [-23, -31],
    rotationY: -0.22,
    labelHeight: 11,
    cameraOffset: [-18, 22, 26],
    groundViewPos: [-32, 2.2, -20],
    floorsNote: '2–3 ชั้น (อ้างอิงจากภาพถ่ายทางอากาศ)',
    architectureNote:
      'โดดเด่นด้วยโดมทรงกลมสีขาวทางด้านตะวันตกเฉียงเหนือ เชื่อมต่อกับโถงนิทรรศการหลังคาโค้งติดตั้งแผงโซลาร์เซลล์ 2 แนว และปีกหลังคาโค้งสีเงินทางตะวันออก',
    zoneSummary: 'Zone C (โซนตะวันตกค่อนไปทางเหนือ ใกล้วงเวียนด้านหน้าและลานจอดรถโซลาร์เซลล์)',
    modelStatus: 'อ้างอิงภาพถ่ายทางอากาศ',
    routeNodeId: 'bldg_1',
  },
  {
    id: 2,
    nameTh: 'อาคารสถานีดาวเทียม THEOS',
    nameEn: 'THEOS Satellite Station Building',
    shortName: '2. สถานีดาวเทียม THEOS',
    zones: ['C'],
    position: [-22, -13],
    rotationY: -0.05,
    labelHeight: 10.5,
    cameraOffset: [-20, 22, 26],
    groundViewPos: [-34, 2.2, -5],
    floorsNote: '2 ชั้น พร้อมอาคารปีกทิศใต้',
    architectureNote:
      'อาคารปฏิบัติการหลักทรงสี่เหลี่ยมผืนผ้าแนวตะวันออก-ตะวันตก หลังคาติดตั้งแผงโซลาร์เซลล์ขนาดใหญ่ 2 แถวยาว เชื่อมต่อกับอาคารส่วนต่อขยายทางทิศใต้',
    zoneSummary: 'Zone C (โซนตะวันตก อยู่ถัดจากอาคาร 1 และเชื่อมถนนไปยังอาคาร 5)',
    modelStatus: 'อ้างอิงภาพถ่ายทางอากาศ',
    routeNodeId: 'bldg_2',
  },
  {
    id: 3,
    nameTh: 'อาคารศูนย์ภูมิสารสนเทศสิรินธร (สภ.)',
    nameEn: 'Sirindhorn Center for Geo-Informatics (SCGI)',
    shortName: '3. ศูนย์ภูมิสารสนเทศฯ (สภ.)',
    zones: ['A'],
    position: [12, -46],
    rotationY: -0.30,
    labelHeight: 11.5,
    cameraOffset: [12, 24, 30],
    groundViewPos: [2, 2.2, -33],
    floorsNote: '3 ชั้น (แบบมีคอร์ทยาร์ดกลางอาคาร)',
    architectureNote:
      'อาคารขนาดใหญ่รูปทรงสี่เหลี่ยมผืนผ้าล้อมคอร์ทยาร์ดสีเขียวตรงกลาง ตัวอาคารสีครีม-ขาววางตัวเฉียงตามแนวถนนโซนเหนือ พร้อมทางเดินมีหลังคาและที่จอดรถด้านข้าง',
    zoneSummary: 'Zone A (โซนด้านหน้า ทิศเหนือ ใกล้ถนนสายหลักและวงเวียน)',
    modelStatus: 'อ้างอิงภาพถ่ายทางอากาศ',
    routeNodeId: 'bldg_3',
  },
  {
    id: 4,
    nameTh: 'อาคาร Space Inspirium (SI)',
    nameEn: 'Space Inspirium (SI)',
    shortName: '4. Space Inspirium (SI)',
    zones: ['A', 'D'],
    position: [43, -31],
    rotationY: -0.34,
    labelHeight: 11.5,
    cameraOffset: [16, 24, 28],
    groundViewPos: [30, 2.2, -15],
    floorsNote: '2–3 ชั้น พร้อมลานจอดรถทรงโค้งด้านหน้า',
    architectureNote:
      'อาคารพิพิธภัณฑ์และแหล่งเรียนรู้ด้านอวกาศ ทรงโมเดิร์นสี่เหลี่ยมเล่นระดับหลังคาสีเทาเงิน พร้อมโถงกระจกและลานวนรถทรงครึ่งวงกลมด้านทิศใต้',
    zoneSummary: 'Zone A & D (โซนด้านหน้าฝั่งตะวันออกค่อนไปทางเหนือ)',
    modelStatus: 'อ้างอิงภาพถ่ายทางอากาศ',
    routeNodeId: 'bldg_4',
  },
  {
    id: 5,
    nameTh: 'อาคาร Green Office',
    nameEn: 'Green Office Building',
    shortName: '5. Green Office',
    zones: ['B', 'C'],
    position: [-14, 8],
    rotationY: -0.06,
    labelHeight: 9.5,
    cameraOffset: [-14, 18, 22],
    groundViewPos: [-4, 2.2, 16],
    floorsNote: '2 ชั้น (อาคารสำนักงานประหยัดพลังงาน)',
    architectureNote:
      'อาคารสำนักงานเชิงนิเวศขนาดกะทัดรัดรายล้อมด้วยแนวต้นไม้และสวนหย่อม มีซุ้มทางเชื่อมและป้อมควบคุมเส้นทางติดถนนสายกลางฝั่งตะวันออก',
    zoneSummary: 'Zone B & C (โซนกลางค่อนไปทางตะวันตก เชื่อมกลุ่มอาคารเหนือ-ใต้)',
    modelStatus: 'อ้างอิงภาพถ่ายทางอากาศ',
    routeNodeId: 'bldg_5',
  },
  {
    id: 6,
    nameTh: 'อาคาร Vertical View',
    nameEn: 'Vertical View Building',
    shortName: '6. Vertical View',
    zones: ['C', 'E'],
    position: [-47, 57],
    rotationY: 0.0,
    labelHeight: 9.0,
    cameraOffset: [-12, 18, 22],
    groundViewPos: [-47, 2.2, 68],
    floorsNote: '2 ชั้น (แบบจำลองอ้างอิงเบื้องต้น)',
    architectureNote:
      'อาคารแนวนอนโทนสีขาว-เทา ตั้งอยู่ทางทิศใต้ของสระน้ำรูปตัว L ฝั่งตะวันตก มีปีกอาคารด้านข้างและสนามหญ้าเปิดโล่งด้านหน้า',
    zoneSummary: 'Zone C & E (โซนตะวันตกช่วงล่าง ใกล้อาคาร 7 และสระน้ำสวนพฤกษศาสตร์)',
    modelStatus: 'แบบจำลองอ้างอิงเบื้องต้น',
    routeNodeId: 'bldg_6',
  },
  {
    id: 7,
    nameTh: 'อาคาร Vertex View',
    nameEn: 'Vertex View Building',
    shortName: '7. Vertex View',
    zones: ['C', 'E'],
    position: [-27, 63],
    rotationY: 0.0,
    labelHeight: 9.5,
    cameraOffset: [0, 18, 24],
    groundViewPos: [-27, 2.2, 74],
    floorsNote: '2–3 ชั้น (อาคารรูปตัวยูมีลานวงกลมกลาง)',
    architectureNote:
      'กลุ่มอาคารรูปตัวยู (U-Shape) หลังคาแต่งโทนเทอร์ราคอตตา-เทา โอบล้อมลานต้อนรับที่มีวงเวียนไม้ประดับทรงกลมตรงกลาง',
    zoneSummary: 'Zone C & E (โซนตะวันตกช่วงล่าง เชื่อมระหว่างอาคาร 6 และอาคาร 8)',
    modelStatus: 'อ้างอิงภาพถ่ายทางอากาศ',
    routeNodeId: 'bldg_7',
  },
  {
    id: 8,
    nameTh: 'อาคาร Horizon',
    nameEn: 'Horizon Building',
    shortName: '8. Horizon',
    zones: ['C', 'E'],
    position: [-14, 66],
    rotationY: 0.0,
    labelHeight: 9.5,
    cameraOffset: [8, 18, 22],
    groundViewPos: [-9, 2.2, 76],
    floorsNote: '2 ชั้น (ใกล้ประตูทางเข้าทิศใต้)',
    architectureNote:
      'อาคารเล่นระดับหลังคาโทนสีฟ้าอมเขียว-เทา ตั้งอยู่บริเวณแนวรั้วและทางเข้า-ออกด้านทิศใต้ ฝั่งติดกับอาคาร Vertex View',
    zoneSummary: 'Zone C & E (โซนด้านใต้ค่อนไปทางกึ่งกลางฝั่งตะวันตก)',
    modelStatus: 'อ้างอิงภาพถ่ายทางอากาศ',
    routeNodeId: 'bldg_8',
  },
  {
    id: 9,
    nameTh: 'อาคารที่จอดรถและสันทนาการ',
    nameEn: 'Parking & Recreation Building',
    shortName: '9. ที่จอดรถและสันทนาการ',
    zones: ['C', 'E'],
    position: [-76, 65],
    rotationY: 0.0,
    labelHeight: 8.5,
    cameraOffset: [-12, 18, 22],
    groundViewPos: [-68, 2.2, 74],
    floorsNote: '1–2 ชั้น (แบบจำลองอ้างอิงเบื้องต้น)',
    architectureNote:
      'กลุ่มอาคาร 2 หลังคู่บริเวณมุมตะวันตกเฉียงใต้ของโครงการ พร้อมลานจอดรถและสระน้ำขนาดเล็กด้านข้าง ติดแนวถนนและรั้วด้านใต้',
    zoneSummary: 'Zone C & E (มุมล่างซ้ายของพื้นที่โครงการ ใกล้ถนนด้านใต้)',
    modelStatus: 'แบบจำลองอ้างอิงเบื้องต้น',
    routeNodeId: 'bldg_9',
  },
  {
    id: 10,
    nameTh: 'อาคาร Space Centarium',
    nameEn: 'Space Centarium Building',
    shortName: '10. Space Centarium',
    zones: ['B', 'D', 'E'],
    position: [35, 39],
    rotationY: 0.25,
    labelHeight: 12.0,
    cameraOffset: [18, 24, 28],
    groundViewPos: [20, 2.2, 34],
    floorsNote: '2–3 ชั้น (ทรงสามเหลี่ยมล้ำสมัย)',
    architectureNote:
      'อาคารสถาปัตยกรรมรูปทรงสามเหลี่ยมหัวลูกศรสีขาวสะดุดตา หลังคาเอียงลาดซ้อนชั้นและผนังกระจก ขนาบด้วยถนนโค้งรับส่งขนาดใหญ่ทางฝั่งตะวันตก',
    zoneSummary: 'Zone B, D & E (โซนตะวันออกช่วงกลางค่อนไปทางใต้ ใกล้อาคาร 11)',
    modelStatus: 'อ้างอิงภาพถ่ายทางอากาศ',
    routeNodeId: 'bldg_10',
  },
  {
    id: 11,
    nameTh: 'อาคารประกอบและทดสอบดาวเทียม (NAIT)',
    nameEn: 'National Assembly, Integration & Testing Center (NAIT)',
    shortName: '11. ประกอบ/ทดสอบดาวเทียม (NAIT)',
    zones: ['B', 'D', 'E'],
    position: [12, 51],
    rotationY: 0.10,
    labelHeight: 13.0,
    cameraOffset: [0, 26, 32],
    groundViewPos: [2, 2.2, 34],
    floorsNote: 'โถงประกอบดาวเทียมเพดานสูง (High-Bay Cleanroom)',
    architectureNote:
      'อาคารขนาดใหญ่พิเศษหลังคาเมทัลชีทสีขาวเงิน พร้อมปีกอาคารด้านตะวันตกเฉียงเหนือ และสระน้ำสีฟ้าเทอร์ควอยซ์รูปตัว L ทอดตัวอยู่ทางด้านเหนือของอาคาร',
    zoneSummary: 'Zone B, D & E (ช่วงล่างค่อนไปทางกึ่งกลาง เป็นอาคารเด่นที่สุดในโซนใต้)',
    modelStatus: 'อ้างอิงภาพถ่ายทางอากาศ',
    routeNodeId: 'bldg_11',
  },
];

export const ZONES: ZoneInfo[] = [
  {
    id: 'A',
    nameTh: 'Zone A: โซนด้านหน้า (North Zone)',
    nameEn: 'North Zone',
    color: '#0ea5e9',
    description: 'ครอบคลุมพื้นที่ทางเข้าด้านเหนือ วงเวียนด้านหน้า อาคาร 3 (สภ.) และอาคาร 4 (SI)',
    buildingIds: [3, 4],
    polygon: [
      [-50, -78],
      [62, -52],
      [60, -18],
      [-45, -35],
    ],
  },
  {
    id: 'B',
    nameTh: 'Zone B: โซนกลาง (Central Zone)',
    nameEn: 'Central Zone',
    color: '#10b981',
    description: 'พื้นที่เชื่อมต่อส่วนกลาง อาคาร 5 (Green Office), อาคาร 10 (Space Centarium) และอาคาร 11 (NAIT)',
    buildingIds: [5, 10, 11],
    polygon: [
      [-26, -3],
      [56, 2],
      [54, 62],
      [-22, 62],
    ],
  },
  {
    id: 'C',
    nameTh: 'Zone C: โซนตะวันตก (West Zone)',
    nameEn: 'West Zone',
    color: '#f59e0b',
    description: 'กลุ่มอาคารฝั่งตะวันตก 1, 2, 5, 6, 7, 8 และ 9 รวมถึงลานจอดรถโซลาร์เซลล์และสวนพฤกษศาสตร์',
    buildingIds: [1, 2, 5, 6, 7, 8, 9],
    polygon: [
      [-64, -44],
      [-4, -40],
      [-5, 76],
      [-88, 76],
    ],
  },
  {
    id: 'D',
    nameTh: 'Zone D: โซนตะวันออก (East Zone)',
    nameEn: 'East Zone',
    color: '#8b5cf6',
    description: 'ฝั่งตะวันออกประกอบด้วยอาคาร 4 (SI), ลานเปิดโล่งฝั่งตะวันออก, อาคาร 10 และอาคาร 11',
    buildingIds: [4, 10, 11],
    polygon: [
      [4, -44],
      [76, -24],
      [62, 64],
      [2, 66],
    ],
  },
  {
    id: 'E',
    nameTh: 'Zone E: โซนด้านหลัง (South Zone)',
    nameEn: 'South Zone',
    color: '#ef4444',
    description: 'กลุ่มอาคารด้านใต้ (6, 7, 8, 9, 10, 11) ถนนแนวรั้วด้านทิศใต้ และประตูทางเข้าฝั่งถนนสุขุมวิท',
    buildingIds: [6, 7, 8, 9, 10, 11],
    polygon: [
      [-88, 42],
      [62, 34],
      [58, 74],
      [-88, 77],
    ],
  },
];

// Accurate road graph based on Aerial Orthophoto (Image 1) and SKP Plan (Image 3)
export const ROAD_NODES: Record<string, RoadNode> = {
  north_gate: {
    id: 'north_gate',
    labelTh: 'ทางเข้าหลักด้านเหนือ',
    position: [-12, -87],
    landmarkNote: 'จุดเริ่มต้นถนนคู่ขนานเกาะกลางลายโค้งด้านทิศเหนือ',
  },
  roundabout: {
    id: 'roundabout',
    labelTh: 'วงเวียนด้านหน้าโครงการ',
    position: [-22, -56],
    landmarkNote: 'วงเวียนน้ำพุและแปลงไม้ประดับด้านหน้าโครงการ',
  },
  west_loop_n: {
    id: 'west_loop_n',
    labelTh: 'ทางแยกฝั่งตะวันตก (เหนืออาคาร 1)',
    position: [-35, -45],
    landmarkNote: 'มุมลานหญ้าทางเดินตัดไขว้ ใกล้อาคาร Visionarium',
  },
  bldg_1: {
    id: 'bldg_1',
    labelTh: 'อาคาร 1 (Visionarium)',
    position: [-24, -39],
    landmarkNote: 'หน้าโถงโดมกลม อาคาร Visionarium',
  },
  bldg_2: {
    id: 'bldg_2',
    labelTh: 'อาคาร 2 (สถานีดาวเทียม THEOS)',
    position: [-34, -12],
    landmarkNote: 'แนวถนนด้านหน้าอาคาร THEOS ฝั่งตะวันตก',
  },
  west_cross_jct: {
    id: 'west_cross_jct',
    labelTh: 'สามแยกถนนขวางอาคาร 2–5',
    position: [-36, -1],
    landmarkNote: 'จุดเชื่อมถนนจากอาคาร 2 มุ่งสู่อาคาร 5 และสวนฝั่งตะวันตก',
  },
  central_5_jct: {
    id: 'central_5_jct',
    labelTh: 'หน้าอาคาร 5 (Green Office)',
    position: [-8, 5],
    landmarkNote: 'บริเวณซุ้มประตูเชื่อมและหน้าอาคาร Green Office',
  },
  bldg_5: {
    id: 'bldg_5',
    labelTh: 'อาคาร 5 (Green Office)',
    position: [-14, 2],
    landmarkNote: 'ลานหน้าอาคาร Green Office',
  },
  central_north_jct: {
    id: 'central_north_jct',
    labelTh: 'ทางแยกสายกลางด้านเหนือ',
    position: [-3, -38],
    landmarkNote: 'จุดเชื่อมระหว่างวงเวียน อาคาร 3 และถนนสายกลาง',
  },
  bldg_3: {
    id: 'bldg_3',
    labelTh: 'อาคาร 3 (ศูนย์ภูมิสารสนเทศฯ สภ.)',
    position: [12, -37],
    landmarkNote: 'ด้านหน้าอาคารศูนย์ภูมิสารสนเทศสิรินธร (สภ.)',
  },
  east_4_loop: {
    id: 'east_4_loop',
    labelTh: 'ลานโค้งหน้าอาคาร 4 (SI)',
    position: [34, -16],
    landmarkNote: 'ลานจอดรถรูปครึ่งวงกลมหน้าอาคาร Space Inspirium',
  },
  bldg_4: {
    id: 'bldg_4',
    labelTh: 'อาคาร 4 (Space Inspirium)',
    position: [40, -23],
    landmarkNote: 'โถงทางเข้าอาคาร Space Inspirium (SI)',
  },
  central_curve_jct: {
    id: 'central_curve_jct',
    labelTh: 'ทางแยกโค้งพื้นที่ส่วนกลาง',
    position: [1, 14],
    landmarkNote: 'บริเวณทางแยกถนนโค้งลงสู่อาคาร 10 และอาคาร 11',
  },
  east_curve_n: {
    id: 'east_curve_n',
    labelTh: 'ถนนโค้งตะวันออก (หน้าอาคาร 10)',
    position: [26, 20],
    landmarkNote: 'ช่วงถนนโค้งกว้างด้านหน้าอาคาร Space Centarium',
  },
  bldg_10: {
    id: 'bldg_10',
    labelTh: 'อาคาร 10 (Space Centarium)',
    position: [28, 38],
    landmarkNote: 'ลานจอดและทางเข้าฝั่งตะวันตกของอาคาร Space Centarium',
  },
  bldg_11: {
    id: 'bldg_11',
    labelTh: 'อาคาร 11 (NAIT)',
    position: [21, 32],
    landmarkNote: 'ทางเข้าด้านเหนือใกล้สระน้ำสีฟ้าของอาคาร NAIT',
  },
  south_park_jct: {
    id: 'south_park_jct',
    labelTh: 'ถนนริมสวนพฤกษศาสตร์ (ตะวันตก)',
    position: [-47, 26],
    landmarkNote: 'แนวถนนฝั่งตะวันตกเลียบสวนและสระน้ำรูปตัว L',
  },
  south_gate_road: {
    id: 'south_gate_road',
    labelTh: 'ถนนประตูทางเข้าด้านใต้ (ฝั่งสุขุมวิท)',
    position: [-5, 73],
    landmarkNote: 'ประตูทางเข้า GISTDA ฝั่งทิศใต้ (ติดถนนสุขุมวิท)',
  },
  bldg_8: {
    id: 'bldg_8',
    labelTh: 'อาคาร 8 (Horizon)',
    position: [-14, 73],
    landmarkNote: 'ด้านหน้าอาคาร Horizon ฝั่งถนนด้านใต้',
  },
  bldg_7: {
    id: 'bldg_7',
    labelTh: 'อาคาร 7 (Vertex View)',
    position: [-27, 73],
    landmarkNote: 'ปากทางเข้าลานวงกลมอาคาร Vertex View',
  },
  bldg_6: {
    id: 'bldg_6',
    labelTh: 'อาคาร 6 (Vertical View)',
    position: [-47, 72],
    landmarkNote: 'ด้านหน้าอาคาร Vertical View ฝั่งถนนด้านใต้',
  },
  bldg_9: {
    id: 'bldg_9',
    labelTh: 'อาคาร 9 (ที่จอดรถและสันทนาการ)',
    position: [-66, 73],
    landmarkNote: 'มุมล่างซ้าย ถนนหน้าอาคารที่จอดรถและสันทนาการ',
  },
};

export const ROAD_EDGES: RoadEdge[] = [
  // 7.1 North Entrance & Roundabout
  {
    from: 'north_gate',
    to: 'roundabout',
    roadNameTh: 'ถนนทางเข้าด้านเหนือ',
    category: 'entrance',
    verified: true,
    waypoints: [[-17, -71]],
  },
  {
    from: 'roundabout',
    to: 'central_north_jct',
    roadNameTh: 'ถนนสายหลักด้านเหนือ',
    category: 'entrance',
    verified: true,
    waypoints: [[-13, -49]],
  },
  {
    from: 'roundabout',
    to: 'west_loop_n',
    roadNameTh: 'ถนนแยกวงเวียนฝั่งตะวันตก',
    category: 'west',
    verified: true,
  },
  // 7.3 West Roads (1, 2, 5, 6, 7, 8, 9)
  {
    from: 'roundabout',
    to: 'bldg_1',
    roadNameTh: 'ทางเข้าอาคาร Visionarium',
    category: 'west',
    verified: true,
  },
  {
    from: 'west_loop_n',
    to: 'bldg_1',
    roadNameTh: 'ถนนเชื่อมวงเวียน-อาคาร 1',
    category: 'west',
    verified: true,
  },
  {
    from: 'west_loop_n',
    to: 'bldg_2',
    roadNameTh: 'ถนนฝั่งตะวันตก (อาคาร 1–2)',
    category: 'west',
    verified: true,
    waypoints: [[-39, -30]],
  },
  {
    from: 'bldg_1',
    to: 'bldg_2',
    roadNameTh: 'ทางเชื่อมอาคาร 1–2',
    category: 'connector',
    verified: true,
    waypoints: [[-33, -27]],
  },
  {
    from: 'bldg_2',
    to: 'west_cross_jct',
    roadNameTh: 'ถนนฝั่งตะวันตกช่วงอาคาร 2',
    category: 'west',
    verified: true,
  },
  {
    from: 'west_cross_jct',
    to: 'bldg_5',
    roadNameTh: 'ถนนขวางเชื่อมอาคาร 2–5',
    category: 'main',
    verified: true,
    waypoints: [[-24, 0]],
  },
  {
    from: 'bldg_5',
    to: 'central_5_jct',
    roadNameTh: 'ทางหน้าอาคาร Green Office',
    category: 'main',
    verified: true,
  },
  {
    from: 'west_cross_jct',
    to: 'south_park_jct',
    roadNameTh: 'ถนนริมสวนพฤกษศาสตร์ฝั่งตะวันตก',
    category: 'west',
    verified: true,
    waypoints: [[-41, 12]],
  },
  {
    from: 'south_park_jct',
    to: 'bldg_6',
    roadNameTh: 'ถนนเชื่อมสวนฝั่งตะวันตก–อาคาร 6',
    category: 'west',
    verified: true,
    waypoints: [[-56, 48], [-55, 68]],
  },
  // 7.2 Central Roads & 7.4 East Roads
  {
    from: 'central_north_jct',
    to: 'bldg_3',
    roadNameTh: 'ถนนหน้าอาคาร 3 (สภ.)',
    category: 'east',
    verified: true,
  },
  {
    from: 'bldg_3',
    to: 'east_4_loop',
    roadNameTh: 'ถนนฝั่งตะวันออกเชื่อมอาคาร 3–4',
    category: 'east',
    verified: true,
    waypoints: [[23, -31], [27, -21]],
  },
  {
    from: 'east_4_loop',
    to: 'bldg_4',
    roadNameTh: 'ทางเข้าลานโค้งอาคาร Space Inspirium',
    category: 'east',
    verified: true,
  },
  {
    from: 'central_north_jct',
    to: 'central_5_jct',
    roadNameTh: 'ถนนสายหลักแนวเหนือ–กลาง',
    category: 'main',
    verified: true,
    waypoints: [[3, -24], [-1, -8]],
  },
  {
    from: 'central_5_jct',
    to: 'central_curve_jct',
    roadNameTh: 'ถนนสายกลางบริเวณอาคาร 5',
    category: 'main',
    verified: true,
  },
  {
    from: 'central_curve_jct',
    to: 'east_curve_n',
    roadNameTh: 'ถนนโค้งพื้นที่ส่วนกลาง',
    category: 'main',
    verified: true,
    waypoints: [[14, 15]],
  },
  {
    from: 'east_curve_n',
    to: 'bldg_11',
    roadNameTh: 'ทางเข้าอาคารประกอบและทดสอบดาวเทียม (NAIT)',
    category: 'east',
    verified: true,
  },
  {
    from: 'east_curve_n',
    to: 'bldg_10',
    roadNameTh: 'ถนนโค้งหน้าอาคาร Space Centarium',
    category: 'east',
    verified: true,
    waypoints: [[29, 28]],
  },
  {
    from: 'bldg_11',
    to: 'bldg_10',
    roadNameTh: 'ถนนเชื่อมอาคาร 10–11',
    category: 'connector',
    verified: true,
  },
  // South Perimeter Road (7.3 & 7.4)
  {
    from: 'bldg_9',
    to: 'bldg_6',
    roadNameTh: 'ถนนแนวรั้วด้านทิศใต้ (ช่วงอาคาร 9–6)',
    category: 'south',
    verified: true,
  },
  {
    from: 'bldg_6',
    to: 'bldg_7',
    roadNameTh: 'ถนนด้านทิศใต้ (ช่วงอาคาร 6–7)',
    category: 'south',
    verified: true,
  },
  {
    from: 'bldg_7',
    to: 'bldg_8',
    roadNameTh: 'ถนนด้านทิศใต้ (ช่วงอาคาร 7–8)',
    category: 'south',
    verified: true,
  },
  {
    from: 'bldg_8',
    to: 'south_gate_road',
    roadNameTh: 'ถนนประตูทางเข้าด้านใต้',
    category: 'south',
    verified: true,
  },
  {
    from: 'south_gate_road',
    to: 'bldg_10',
    roadNameTh: 'ทางเชื่อมประตูด้านใต้–อาคาร 10/11 (รอตรวจสอบเส้นทางเชื่อมภายใน)',
    category: 'south',
    verified: false,
    waypoints: [[20, 72], [33, 62]],
  },
];

export const ROUTE_LOCATIONS = [
  { id: 'north_gate', label: 'ทางเข้าหลักด้านเหนือ (North Gate)' },
  { id: 'roundabout', label: 'วงเวียนด้านหน้าโครงการ' },
  { id: 'south_gate_road', label: 'ประตูทางเข้าด้านใต้ (ฝั่งสุขุมวิท)' },
  ...BUILDINGS.map((b) => ({
    id: b.routeNodeId,
    label: `อาคาร ${b.id}: ${b.nameTh}`,
  })),
];

function dist2D(a: [number, number], b: [number, number]): number {
  const dx = a[0] - b[0];
  const dz = a[1] - b[1];
  return Math.hypot(dx, dz);
}

function edgeLength(edge: RoadEdge): number {
  const pts: [number, number][] = [
    ROAD_NODES[edge.from].position,
    ...(edge.waypoints ?? []),
    ROAD_NODES[edge.to].position,
  ];
  let sum = 0;
  for (let i = 1; i < pts.length; i++) {
    sum += dist2D(pts[i - 1], pts[i]);
  }
  // Slightly penalize unverified connections unless strictly required
  return edge.verified ? sum : sum + 55;
}

function getTurnDirectionTh(
  prev: [number, number],
  curr: [number, number],
  next: [number, number],
): string {
  const v1x = curr[0] - prev[0];
  const v1z = curr[1] - prev[1];
  const v2x = next[0] - curr[0];
  const v2z = next[1] - curr[1];
  const cross = v1x * v2z - v1z * v2x;
  const dot = v1x * v2x + v1z * v2z;
  const angle = Math.atan2(cross, dot); // positive = right in screen X,Z? Let's verify:
  // Forward (0, 1) -> Right (-1, 0): cross = 0*0 - 1*(-1) = +1 => wait:
  // Looking in +Z (0,1), +X is Left, -X is Right!
  // Let's use standard screen/camera logic: cross < -0.35 => เลี้ยวขวา, cross > 0.35 => เลี้ยวซ้าย?
  // Let's check: forward = (0, -1) (North), right = (+1, 0) (East):
  // v1 = (0, -1), v2 = (1, 0) => cross = 0*0 - (-1)*1 = +1!
  // So positive cross = Turn Right (เลี้ยวขวา), negative cross = Turn Left (เลี้ยวซ้าย)!
  if (Math.abs(angle) < 0.35) return 'ตรงไป';
  if (angle > 0) return 'เลี้ยวขวา';
  return 'เลี้ยวซ้าย';
}

export function computeRoute(fromId: string, toId: string): ComputedRoute | null {
  if (!ROAD_NODES[fromId] || !ROAD_NODES[toId] || fromId === toId) {
    return null;
  }

  // Build adjacency list
  const adj: Record<string, { neighbor: string; edge: RoadEdge; cost: number }[]> = {};
  for (const id of Object.keys(ROAD_NODES)) {
    adj[id] = [];
  }
  for (const edge of ROAD_EDGES) {
    const cost = edgeLength(edge);
    adj[edge.from].push({ neighbor: edge.to, edge, cost });
    adj[edge.to].push({ neighbor: edge.from, edge, cost });
  }

  // Dijkstra
  const dist: Record<string, number> = {};
  const prevNode: Record<string, string | null> = {};
  const prevEdge: Record<string, RoadEdge | null> = {};
  const unvisited = new Set(Object.keys(ROAD_NODES));

  for (const id of unvisited) {
    dist[id] = Infinity;
    prevNode[id] = null;
    prevEdge[id] = null;
  }
  dist[fromId] = 0;

  while (unvisited.size > 0) {
    let u: string | null = null;
    let best = Infinity;
    for (const id of unvisited) {
      if (dist[id] < best) {
        best = dist[id];
        u = id;
      }
    }
    if (!u || best === Infinity) break;
    if (u === toId) break;
    unvisited.delete(u);

    for (const { neighbor, edge, cost } of adj[u]) {
      if (!unvisited.has(neighbor)) continue;
      const alt = dist[u] + cost;
      if (alt < dist[neighbor]) {
        dist[neighbor] = alt;
        prevNode[neighbor] = u;
        prevEdge[neighbor] = edge;
      }
    }
  }

  if (dist[toId] === Infinity) return null;

  const nodePath: string[] = [];
  const edgePath: RoadEdge[] = [];
  let curr: string | null = toId;
  while (curr) {
    nodePath.unshift(curr);
    const e = prevEdge[curr];
    if (e) edgePath.unshift(e);
    curr = prevNode[curr];
  }

  // Build polyline points
  const points: [number, number][] = [];
  let hasUnverifiedSegment = false;

  for (let i = 0; i < edgePath.length; i++) {
    const e = edgePath[i];
    if (!e.verified) hasUnverifiedSegment = true;
    const fromNodeId = nodePath[i];
    const forward = e.from === fromNodeId;
    const wps = e.waypoints ? (forward ? e.waypoints : [...e.waypoints].reverse()) : [];

    if (i === 0) {
      points.push(ROAD_NODES[fromNodeId].position);
    }
    for (const wp of wps) {
      points.push(wp);
    }
    points.push(ROAD_NODES[nodePath[i + 1]].position);
  }

  // Build turn-by-turn security guard steps & turn markers
  const steps: RouteStep[] = [];
  const turnMarkers: { position: [number, number]; label: string }[] = [];

  steps.push({
    nodeId: nodePath[0],
    instructionTh: `เริ่มต้นที่ ${ROAD_NODES[nodePath[0]].labelTh}`,
    landmarkTh: ROAD_NODES[nodePath[0]].landmarkNote,
    roadNameTh: edgePath[0]?.roadNameTh ?? '',
    verified: true,
  });

  for (let i = 1; i < nodePath.length - 1; i++) {
    const prevPos = ROAD_NODES[nodePath[i - 1]].position;
    const currPos = ROAD_NODES[nodePath[i]].position;
    const nextPos = ROAD_NODES[nodePath[i + 1]].position;
    const dir = getTurnDirectionTh(prevPos, currPos, nextPos);
    const nextEdge = edgePath[i];
    const node = ROAD_NODES[nodePath[i]];

    const instruction = nextEdge.verified
      ? `${dir}ที่ ${node.labelTh} เข้าสู่${nextEdge.roadNameTh}`
      : `ช่วง ${node.labelTh} -> ${ROAD_NODES[nodePath[i + 1]].labelTh}: รอตรวจสอบข้อมูลเส้นทางจริงจากภาคสนาม`;

    steps.push({
      nodeId: node.id,
      instructionTh: instruction,
      landmarkTh: node.landmarkNote,
      roadNameTh: nextEdge.roadNameTh,
      verified: nextEdge.verified,
    });

    if (dir !== 'ตรงไป') {
      turnMarkers.push({
        position: currPos,
        label: dir,
      });
    }
  }

  const lastNode = ROAD_NODES[nodePath[nodePath.length - 1]];
  const lastEdge = edgePath[edgePath.length - 1];
  steps.push({
    nodeId: lastNode.id,
    instructionTh: lastEdge.verified
      ? `ถึงจุดหมาย: ${lastNode.labelTh}`
      : `ถึงจุดหมาย: ${lastNode.labelTh} (หมายเหตุ: ช่วงท้ายรอตรวจสอบข้อมูลเส้นทางจริง)`,
    landmarkTh: lastNode.landmarkNote,
    roadNameTh: lastEdge.roadNameTh,
    verified: lastEdge.verified,
  });

  return {
    fromId,
    toId,
    points,
    steps,
    turnMarkers,
    hasUnverifiedSegment,
  };
}
