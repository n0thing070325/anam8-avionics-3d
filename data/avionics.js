// ANAM8 에비오닉스 3D 뷰어 데이터. 팀원은 이 파일만 고치면 됩니다.
// 좌표: 보드 중심이 (0,0), +x 오른쪽, +y 위쪽(▲ 표시), 단위 mm. rot은 반시계 방향 각도.
// layers는 아래층부터 위층 순서입니다. gerber에 "gerber/파일.zip"을 적으면 실제 거버로 그립니다.
// mount: SMD(표면 실장) / TH(스루홀) / MOD(모듈).  state: done(설계됨) / plan(가안)
window.AVIONICS = {
  gap: 11, thick: 1.6, radius: 42.5, maxHeight: 8, updated: '2026-12-31',
  holes: [[0, 36], [36, 0], [0, -36], [-36, 0]],
  layers: [
    { id: 'power', name: '전원층', state: 'plan', gerber: null,
      sum: '배터리를 받아 3.3V와 5V를 만들고 버스로 올려 보냅니다.',
      parts: [
        { ref: 'J2', name: 'XT30PW-M 배터리 입력', kind: 'xt30', x: -15.6, y: -15.6, rot: 135, w: 10.5, d: 12, h: 5.5, mount: 'TH', tag: '배터리 XT30', cable: 'battery', note: '기판 옆으로 꽂는 스루홀 커넥터. 정격 15A라 여유가 크고 진동에 잘 빠지지 않습니다. 꽂은 플러그가 동체 벽에 닿지 않게 안쪽에 두었습니다. 크기는 근삿값입니다.' },
        { ref: 'F1', name: '퓨즈', kind: 'chip', x: 2, y: -20, rot: 0, w: 4.5, d: 3.2, h: 1.5, color: 0xd8d2bd, mount: 'SMD', tag: '퓨즈', note: '배터리 합선에 대비한 제안입니다. 용량은 정해야 합니다.' },
        { ref: 'SW1', name: '전원 스위치', kind: 'switch', x: 24.4, y: -24.4, rot: 225, w: 12, d: 6, h: 5, mount: 'TH', tag: '전원 스위치', note: '부품 미정. 진동에 밀리지 않는 잠금식이나 나사식 스위치를 권합니다.' },
        { ref: 'U1', name: '3.3V 벅-부스트 (Pololu S9V11F3S5)', kind: 'module', x: -14, y: 15.5, rot: 0, w: 15.24, d: 12.7, h: 4.3, color: 0x1f5f3a, mount: 'MOD', tag: '3.3V 컨버터', note: '입력 2~16V라 1S 배터리가 3.3V 아래로 내려가도 3.3V를 유지합니다. 연속 1.5A로 스펙의 500mA 조건을 넘습니다.' },
        { ref: 'U3', name: '5V 부스트 (Pololu U3V16F5)', kind: 'module', x: 13, y: 15.5, rot: 0, w: 13.1, d: 8.1, h: 3, color: 0x1f5f3a, mount: 'MOD', tag: '5V 컨버터', note: 'BE-220 GPS가 3.6V 이상을 요구해서 필요합니다. 시작 전압은 2.7V 이상입니다.' },
        { ref: 'C1', name: '3.3V 출력 커패시터', kind: 'ecap', x: -27, y: 11, rot: 0, w: 6.3, d: 6.3, h: 5.4, mount: 'SMD', note: '값은 회로 설계 때 정합니다.' },
        { ref: 'C2', name: '5V 출력 커패시터', kind: 'ecap', x: 26, y: 13, rot: 0, w: 6.3, d: 6.3, h: 5.4, mount: 'SMD', note: '값은 회로 설계 때 정합니다.' }
      ] },
    { id: 'sensor', name: '센서층', state: 'plan', gerber: null,
      sum: '기압과 자세를 재서 I2C 두 가닥으로 제어층에 보냅니다.',
      parts: [
        { ref: 'U1', name: 'BMP388 기압 센서 (Adafruit 모듈)', kind: 'module', x: 0, y: 17, rot: 0, w: 21.6, d: 16.6, h: 3, lift: 2.5, color: 0x23262b, mount: 'MOD', tag: 'BMP388 기압', note: 'I2C 주소 0x77. 바람과 햇빛이 직접 닿지 않게 하고 전원층 컨버터의 열에서 떨어뜨립니다.' },
        { ref: 'U2', name: 'BNO055 자세 센서 (Adafruit 모듈)', kind: 'module', x: 0, y: -17, rot: 0, w: 27, d: 20, h: 4, lift: 2.5, color: 0x23262b, mount: 'MOD', tag: 'BNO055 자세', note: 'I2C 주소 0x28. 센서 융합 모드의 가속도 범위는 ±4g입니다. 모듈 방향을 정한 뒤 펌웨어의 축 설정과 맞춥니다.' }
      ] },
    { id: 'control', name: '제어층', state: 'done', gerber: null, board: 'control',
      sum: 'Pico 2가 센서를 읽고, 기록하고, LoRa로 지상국에 보냅니다. 배선과 패드는 PCB v0.1 그대로이고, 구리 면은 쿠퍼를 깐 모습을 근사해 그렸습니다.',
      parts: [
        { ref: 'U1', name: 'Raspberry Pi Pico 2', kind: 'pico', x: 0, y: 16.5, rot: 0, w: 51, d: 21, h: 3.6, mount: 'SMD', hand: 1, tag: 'Pico 2', note: '소켓 없이 가장자리 패드를 직접 납땜합니다. USB는 왼쪽 홈으로 꽂습니다.' },
        { ref: 'U2', name: 'E22-900M22S LoRa', kind: 'can', x: -14, y: -20, rot: 0, w: 14, d: 20, h: 3, mount: 'SMD', code: 'C411293', tag: 'E22 LoRa', cable: 'antenna', note: '안테나는 IPEX 동축선으로 외부 포드까지 뺍니다. 안테나 없이 송신하면 안 됩니다.' },
        { ref: 'J2', name: 'microSD 소켓 (Push-Pull)', kind: 'sd', x: 14, y: -29, rot: 0, w: 14, d: 14.5, h: 1.9, mount: 'SMD', code: 'C961681', tag: 'microSD', note: '카드를 가장자리에서 넣습니다. 비행 전에 카드 위를 캡톤 테이프로 고정합니다.' },
        { ref: 'C5', name: '100µF 16V 전해 커패시터', kind: 'ecap', x: -.6, y: -21, rot: 0, w: 6.3, d: 6.3, h: 5.4, mount: 'SMD', code: 'C51953428', note: 'E22가 송신하는 순간의 전류를 받쳐 줍니다.' },
        { ref: 'D1', name: 'B5819W 쇼트키 다이오드', kind: 'chip', x: -18.6, y: 31.5, rot: 0, w: 2.7, d: 1.6, h: 1.1, color: 0x222222, mount: 'SMD', code: 'C8598', note: 'VBAT에서 Pico VSYS로 가는 길. USB를 꽂았을 때 역류를 막습니다.' },
        { ref: 'C1', name: '100nF', kind: 'chip', x: -3.4, y: -14.04, rot: 0, w: 2, d: 1.25, h: .9, mount: 'SMD', code: 'C1711' },
        { ref: 'C3', name: '10µF', kind: 'chip', x: -2.4, y: -16.8, rot: 0, w: 2, d: 1.25, h: 1.2, mount: 'SMD', code: 'C48579580' },
        { ref: 'C2', name: '100nF', kind: 'chip', x: 6.2, y: -31.8, rot: 90, w: 2, d: 1.25, h: .9, mount: 'SMD', code: 'C1711' },
        { ref: 'C4', name: '10µF', kind: 'chip', x: 6.2, y: -27.3, rot: 90, w: 2, d: 1.25, h: 1.2, mount: 'SMD', code: 'C48579580' },
        { ref: 'C6', name: '100nF', kind: 'chip', x: -7.4, y: 34.3, rot: 0, w: 2, d: 1.25, h: .9, mount: 'SMD', code: 'C1711' },
        { ref: 'R1', name: '100kΩ', kind: 'res', x: -12.2, y: 31.5, rot: 0, w: 2, d: 1.25, h: .55, mount: 'SMD', code: 'C149504' },
        { ref: 'R2', name: '100kΩ', kind: 'res', x: -7.4, y: 31.5, rot: 0, w: 2, d: 1.25, h: .55, mount: 'SMD', code: 'C149504' },
        { ref: 'R3', name: '10kΩ', kind: 'res', x: 22.6, y: -28, rot: 90, w: 2, d: 1.25, h: .55, mount: 'SMD', code: 'C17414' }
      ] },
    { id: 'gps', name: 'GPS층', state: 'plan', gerber: null,
      sum: '위치를 받고, 외벽 포드로 나가는 선을 모읍니다.',
      parts: [
        { ref: 'U1', name: 'BE-220 GPS', kind: 'gps', x: 0, y: 17, rot: 0, w: 22, d: 20, h: 6, mount: 'MOD', tag: 'BE-220 GPS', note: '크기는 같은 계열인 BN-220(22×20×6mm) 값입니다. 받은 모듈을 재서 고쳐 주세요. 외피가 탄소섬유라 동체 안에서는 위성 신호를 받기 어렵습니다. 장착 화면에서는 플라스틱 포드로 옮긴 모습으로 그렸습니다.' },
        { ref: 'J2', name: 'JST XH 4핀 (GPS 포드)', kind: 'jst', pins: 4, x: 24.4, y: 24.4, rot: 315, w: 12.4, d: 11.5, h: 6.5, mount: 'TH', tag: 'GPS 포드 XH 4핀', cable: 'pod', note: '5V, GND, GPS_TX, GPS_RX. GPS를 포드로 뺄 때 씁니다.' },
        { ref: 'J3', name: 'JST XH 3핀 (상태 LED 포드)', kind: 'jst', pins: 3, x: 24.4, y: -24.4, rot: 225, w: 9.9, d: 11.5, h: 6.5, mount: 'TH', tag: 'LED 포드 XH 3핀', cable: 'pod', note: 'VBAT, LED_DATA, GND. 어느 층에 둘지는 아직 정하지 않았습니다.' },
        { ref: 'U2', name: '74AHCT1G125 레벨 변환', kind: 'chip', x: 12, y: -15, rot: 0, w: 2.9, d: 1.6, h: 1.1, color: 0x222222, mount: 'SMD', note: '3.3V LED 신호가 SK6812 기준에 아슬아슬해서 넣는 버퍼입니다.' },
        { ref: 'BZ1', name: '부저', kind: 'buzzer', x: -16, y: -17, rot: 0, w: 9, d: 9, h: 4, mount: 'SMD', tag: '부저', note: '사용 여부가 미정입니다. 안암7에서 쓴 TMB12A05는 높이 제한 8mm를 넘으므로 낮은 제품을 씁니다.' }
      ] }
  ],
  // 동체 장착. 지름은 설계과 확인 전의 가정값이다. angle은 +x에서 반시계 방향, level은 기준 층, dy는 그 층 윗면에서의 높이
  mount: {
    inner: 100, wall: 2, below: 45, above: 62, plate: 4,
    items: [
      { id: 'switch', kind: 'hole', name: '전원 스위치 구멍', angle: 315, level: 'power', dy: 3, d: 9, note: '로켓을 조립한 뒤 바깥에서 전원을 켭니다. 옆에서 돌리거나 누르는 스위치를 골라야 합니다.' },
      { id: 'vent', kind: 'hole', name: '통기 구멍 4개', angle: 290, repeat: 4, level: 'sensor', dy: 4, d: 3, note: 'BMP388이 바깥 기압을 재려면 필요합니다. 같은 높이에 고르게 뚫습니다. 지름은 칸 부피에 맞춰 계산해야 합니다.' },
      { id: 'sd', kind: 'hatch', name: 'microSD 점검창', angle: 286, level: 'control', dy: 2, w: 22, h: 16, note: '기체를 분해하지 않고 카드를 꺼냅니다. 나사 네 개로 닫습니다.' },
      { id: 'usb', kind: 'hatch', name: 'USB 점검창', angle: 161, level: 'control', dy: 3, w: 24, h: 16, note: '펌웨어를 올리고 데이터를 확인합니다. 반대쪽에서 보입니다.' },
      { id: 'lora', kind: 'pod', inside: 'whip', name: 'LoRa 안테나 포드', angle: 246, level: 'control', dy: 38, w: 14, h: 100, d: 14, note: '플라스틱 덮개 안에 약 8cm 안테나를 기체 축과 나란히 세웁니다. 기체 반대편으로는 신호가 약해집니다.' },
      { id: 'gps', kind: 'pod', inside: 'gps', name: 'GPS 포드', angle: 45, level: 'gps', dy: 6, w: 28, h: 36, d: 14, note: 'BE-220을 플라스틱 덮개 안에 둡니다. 옆을 보게 되어 하늘이 절반쯤 가려집니다.' },
      { id: 'led', kind: 'pod', inside: 'led', name: '상태 LED 포드', angle: 315, level: 'gps', dy: 10, w: 12, h: 44, d: 11, note: 'SK6812 세 개를 세로로 둡니다. 발사대에서 상태를 눈으로 봅니다.' },
      { id: 'bolt', kind: 'bolt', name: '고정 나사', angle: 270, repeat: 4, d: 5.5, note: '위아래 격벽을 동체에 고정합니다. 격벽마다 네 개로 그렸고, 개수와 굵기는 설계과가 정합니다.' }
    ]
  },
  battery: { name: '1S LiPo 1000mAh', w: 48, d: 30, h: 9 },
  connectors: [
    { where: '모든 층', layer: 'control', name: '2×20 적층 헤더 2.54mm', mount: 'TH', state: 'done', use: '층간 40핀 버스', note: 'Adafruit 2223 기준. 소켓 8.5mm, 핀 10mm. 직접 납땜합니다.' },
    { where: '전원층', layer: 'power', ref: 'J2', name: 'XT30PW-M', mount: 'TH', state: 'plan', use: '배터리 입력', note: '정격 15A. 쓰는 전류는 최대 약 0.5A입니다.' },
    { where: '전원층', layer: 'power', ref: 'SW1', name: '스위치 (부품 미정)', mount: 'TH', state: 'plan', use: '전체 전원 켜고 끄기', note: '로켓을 조립한 뒤 손이 닿는 위치여야 합니다.' },
    { where: 'GPS층', layer: 'gps', ref: 'J2', name: 'JST XH 4핀 2.5mm', mount: 'TH', state: 'plan', use: 'GPS 외부 포드', note: '5V, GND, TX, RX' },
    { where: 'GPS층', layer: 'gps', ref: 'J3', name: 'JST XH 3핀 2.5mm', mount: 'TH', state: 'plan', use: '상태 LED 포드', note: 'VBAT, 데이터, GND' },
    { where: '제어층', layer: 'control', ref: 'U2', name: 'IPEX 동축', mount: 'SMD', state: 'done', use: 'LoRa 안테나', note: 'E22 모듈에 달려 있습니다.' },
    { where: '제어층', layer: 'control', ref: 'J2', name: 'microSD Push-Pull 소켓', mount: 'SMD', state: 'done', use: '비행 기록', note: 'C961681' },
    { where: '제어층', layer: 'control', ref: 'U1', name: 'Micro USB', mount: 'SMD', state: 'done', use: '펌웨어 업로드, 디버그', note: 'Pico 2에 달려 있습니다.' }
  ],
  bus: [
    ['1, 2', 'VBAT'], ['3, 4, 37, 38', '3V3'], ['33, 34', '5V'], ['5, 6, 8, 12, 18, 31, 32, 39, 40', 'GND'], ['19, 20', 'GPS_TX, GPS_RX'], ['23, 24', 'I2C_SDA, I2C_SCL'],
    ['21, 22', '예비 A, B'], ['28', 'BUZZER'], ['35', 'LED_DATA'], ['25, 26, 29, 30', '점화 신호 (추후)']
  ],
  todo: [
    ['동체 안지름', '100 mm로 가정했습니다. 설계과에서 받은 값으로 바꾸면 장착 화면이 함께 바뀝니다.'],
    ['안테나와 GPS 자리', '외피가 탄소섬유라 외벽 포드로 그렸습니다. 무선 계획서의 1순위는 비전도성 노즈콘 안입니다.'],
    ['배터리 종류와 용량', '1S로 가정했습니다. 2S면 Pico 전원 입력과 전압 측정 회로를 바꿔야 합니다.'],
    ['배터리 커넥터', 'XT30을 제안합니다. 1S 배터리는 JST 단자로 나오는 제품이 많아 선을 바꾸거나 XT30 제품을 골라야 합니다.'],
    ['3.3V, 5V 컨버터', 'Pololu 모듈로 그렸습니다. 기판에 직접 올리는 칩으로 바꿀 수도 있습니다.'],
    ['전원 스위치', '부품과 위치를 설계과와 정해야 합니다.'],
    ['상태 LED와 부저', '부저 사용 여부와 어느 층에 둘지 정해야 합니다.'],
    ['장착 구멍', 'M3 네 개를 0°, 90°, 180°, 270°에 두는 안을 설계과와 확정해야 합니다.'],
    ['점화층', '담당자에게 정보를 받은 뒤 추가합니다. 지금은 자리만 비워 두었습니다.']
  ]
};
