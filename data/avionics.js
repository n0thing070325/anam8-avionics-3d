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
        { ref: 'SW1', name: 'OMRON SS-5GL (핀으로 누르는 스위치)', kind: 'pullpin', x: 24.8, y: -16.9, rot: 225, w: 14.6, d: 19.8, h: 6.4, mount: 'MOD', tag: '전원 스위치', note: '몸체 19.8 × 6.4 mm. 핀이 레버를 누르면 꺼지고 핀을 뽑으면 켜집니다. COM과 NC 단자를 씁니다. 눕혀서 M2 나사로 고정하고 단자는 선으로 납땜합니다. 크기는 데이터시트 값, 자리는 가안입니다.' },
        { ref: 'J3', name: 'JST XH 4핀 (엄빌리컬)', kind: 'jst', pins: 4, x: 24.4, y: 24.4, rot: 315, w: 12.4, d: 11.5, h: 6.5, mount: 'TH', tag: '엄빌리컬 XH 4핀', to: 'umb', note: '1 EXT_5V, 2 GND, 3 UMB_DET, 4 GND' },
        { ref: 'U4', name: '전원 선택 회로 (이상 다이오드)', kind: 'chip', x: 9, y: -8, rot: 0, w: 4, d: 3, h: 1.2, color: 0x222222, mount: 'SMD', tag: '전원 선택', note: '지상 5V와 배터리 중 높은 쪽을 씁니다. 5V가 배터리로 거꾸로 들어가 과충전되는 것을 막아서 꼭 필요합니다. 부품은 미정입니다.' },
        { ref: 'U1', name: '3.3V 벅-부스트 (Pololu S9V11F3S5)', kind: 'module', x: -14, y: 15.5, rot: 0, w: 15.24, d: 12.7, h: 4.3, color: 0x1f5f3a, mount: 'MOD', tag: '3.3V 컨버터', note: '입력 2~16V라 1S 배터리가 3.3V 아래로 내려가도 3.3V를 유지합니다. 연속 1.5A로 스펙의 500mA 조건을 넘습니다.' },
        { ref: 'U3', name: '5V 부스트 (Pololu U3V16F5)', kind: 'module', x: 13, y: 15.5, rot: 0, w: 13.1, d: 8.1, h: 3, color: 0x1f5f3a, mount: 'MOD', tag: '5V 컨버터', note: 'BE-220 GPS가 3.6V 이상을 요구해서 필요합니다. 시작 전압은 2.7V 이상입니다.' },
        { ref: 'C1', name: '3.3V 출력 커패시터', kind: 'ecap', x: -27, y: 11, rot: 0, w: 6.3, d: 6.3, h: 5.4, mount: 'SMD', note: '값은 회로 설계 때 정합니다.' },
        { ref: 'C2', name: '5V 출력 커패시터', kind: 'ecap', x: 26.5, y: 7.5, rot: 0, w: 6.3, d: 6.3, h: 5.4, mount: 'SMD', note: '값은 회로 설계 때 정합니다.' }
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
      sum: 'GPS와 상태 LED 포드로 나가는 선이 여기에 꽂힙니다. 부저도 있습니다.',
      parts: [
        { ref: 'J2', name: 'JST XH 4핀 (GPS 포드)', kind: 'jst', pins: 4, x: 24.4, y: 24.4, rot: 315, w: 12.4, d: 11.5, h: 6.5, mount: 'TH', tag: 'GPS XH 4핀', to: 'gps', note: '1 5V, 2 GND, 3 GPS_TX, 4 GPS_RX' },
        { ref: 'J3', name: 'JST XH 3핀 (상태 LED 포드)', kind: 'jst', pins: 3, x: 24.4, y: -24.4, rot: 225, w: 9.9, d: 11.5, h: 6.5, mount: 'TH', tag: 'LED XH 3핀', to: 'led', note: '1 5V, 2 LED_DATA, 3 GND. 어느 층에 둘지는 아직 정하지 않았습니다.' },
        { ref: 'U2', name: '74AHCT1G125 레벨 변환', kind: 'chip', x: 12, y: -15, rot: 0, w: 2.9, d: 1.6, h: 1.1, color: 0x222222, mount: 'SMD', note: '3.3V LED 신호가 SK6812 기준에 아슬아슬해서 넣는 버퍼입니다.' },
        { ref: 'BZ1', name: '부저', kind: 'buzzer', x: -16, y: -17, rot: 0, w: 9, d: 9, h: 4, mount: 'SMD', tag: '부저', note: '사용 여부가 미정입니다. 안암7에서 쓴 TMB12A05는 높이 제한 8mm를 넘으므로 낮은 제품을 씁니다.' }
      ] }
  ],
  // 동체 장착. 지름은 설계과 확인 전의 가정값이다. angle은 +x에서 반시계 방향, level은 기준 층, dy는 그 층 윗면에서의 높이
  mount: {
    inner: 100, wall: 2, below: 45, above: 62, plate: 4,
    // wires: [색, 기판 쪽, 신호, 끝 부품 쪽]. use: 사용 순서. ask: 설계과에 부탁할 것. demo: 눌러서 움직여 보는 버튼
    items: [
      { id: 'switch', kind: 'hole', name: '전원 핀 구멍', angle: 315, level: 'power', dy: 3.2, d: 5, demo: ['핀 꽂기 (꺼짐)', '핀 뽑기 (켜짐)'],
        note: '빨간 띠가 달린 핀을 발사 준비 때 사람이 손으로 뽑습니다. 구멍 안쪽 전원층에 작은 레버 스위치가 있어서, 핀이 꽂혀 있으면 꺼지고 뽑으면 켜집니다. 엄빌리컬과는 다른 부품입니다.',
        use: ['보관하고 옮기는 동안에는 핀을 꽂아 둡니다. 전원이 꺼져 있습니다.', '발사대에 세우고 엄빌리컬을 붙입니다.', '핀을 똑바로 당겨 뽑습니다. 전원이 켜집니다.', 'LED 포드의 맨 위 불을 확인합니다.', '회수한 뒤 핀을 다시 꽂으면 꺼집니다.'],
        ask: '지름 약 5 mm 구멍과 핀(지름 3 mm)을 곧게 잡아 줄 안내관. 핀이 레버를 정확히 눌러야 해서 자리를 함께 맞춰야 합니다.' },
      { id: 'led', kind: 'pod', inside: 'led', name: '상태 LED 포드', angle: 315, level: 'gps', dy: 12, w: 14, h: 72, d: 11, hole: 3, demo: ['LED 끄기', 'LED 켜기'],
        note: '실제로 파는 LED 8개짜리 막대 모듈(WS2812B, 길이 57 mm)을 세로로 넣습니다. 여덟 개 중 세 개만 켜서 씁니다. LED마다 색을 따로 정할 수 있고 데이터 선은 하나면 됩니다.',
        wires: [['red', 'GPS층 J3-1', '5V', '모듈 5V(VCC) 패드'], ['white', 'GPS층 J3-2', 'LED_DATA', '모듈 DIN(IN) 패드'], ['black', 'GPS층 J3-3', 'GND', '모듈 GND 패드']],
        use: ['맨 위: 전원. 초록이면 정상입니다.', '가운데: GPS. 파랑이면 위성을 잡았습니다.', '맨 아래: 기록과 무선. 흰색이면 정상입니다.', '문제가 있으면 그 자리의 불이 빨강으로 깜빡입니다.', '색과 자리는 프로그램에서 정하는 약속이라 바꿀 수 있습니다.'],
        ask: '안쪽에 약 58 × 11 mm 모듈이 들어갈 포드, 선이 지나갈 지름 약 6 mm 구멍. LED 앞쪽은 빛이 통하는 재질.' },
      { id: 'umb', kind: 'pod', inside: 'umb', name: '엄빌리컬', angle: 45, level: 'power', dy: -8, w: 26, h: 30, d: 16, hole: 1, demo: ['다시 붙이기', '이륙: 분리하기'],
        note: '발사대와 로켓을 잇는 선입니다. 사람이 미리 뽑지 않습니다. 발사 순간 로켓이 올라가면서 저절로 떨어지고, 로켓은 그것으로 이륙을 압니다. 대기 중에는 이 선으로 5V도 넣습니다.',
        wires: [['red', '전원층 J3-1', 'EXT_5V', '자석 커넥터 1번: 지상 5V'], ['black', '전원층 J3-2', 'GND', '자석 커넥터 2번: 지상 GND'], ['white', '전원층 J3-3', 'UMB_DET', '자석 커넥터 4번: 지상 쪽에서 5번과 이음'], ['black', '전원층 J3-4', 'GND', '자석 커넥터 5번: 지상 쪽에서 4번과 이음']],
        use: ['발사대에 세운 뒤 지상 쪽 커넥터를 아래에서 붙입니다. 지상 케이블은 발사대에 묶어 둡니다.', '붙어 있으면 UMB_DET는 LOW입니다. Pico의 GP8이 읽습니다.', '로켓이 올라가면 커넥터가 떨어지고, 10kΩ 풀업 저항이 신호를 HIGH로 올립니다. 전원은 배터리로 넘어갑니다.', '떨어진 신호 하나로 이륙을 판단하지 않습니다. 가속도와 기압도 함께 확인합니다.', '3번 접점은 비워 두어 5V와 신호 사이를 벌립니다.'],
        ask: '포드 자리와 선 구멍 지름 약 7 mm. 커넥터 자리는 약 20 × 4.2 mm이고 아래를 봐야 합니다. 떨어지는 힘은 실물로 함께 시험해야 합니다.' },
      { id: 'gps', kind: 'pod', inside: 'gps', name: 'GPS 포드', angle: 45, level: 'gps', dy: 6, w: 28, h: 36, d: 14, hole: 3,
        note: 'BE-220 모듈을 플라스틱 포드 안에 안테나가 바깥을 보게 붙입니다. 옆을 보기 때문에 하늘이 절반쯤 가려집니다.',
        wires: [['red', 'GPS층 J2-1', '5V', 'BE-220 VCC'], ['black', 'GPS층 J2-2', 'GND', 'BE-220 GND'], ['white', 'GPS층 J2-3', 'GPS_TX', 'BE-220 TX → Pico GP5'], ['blue', 'GPS층 J2-4', 'GPS_RX', 'BE-220 RX ← Pico GP4']],
        use: ['모듈을 포드에 붙이고 선을 동체 안으로 넣습니다.', '스택을 넣기 전에 GPS층 J2에 꽂습니다.', '야외에서 전원을 켜고 LED 포드 가운데 불이 파랑이 될 때까지 기다립니다.'],
        ask: '선 구멍 지름 약 7 mm. 포드는 탄소섬유가 아닌 플라스틱이나 유리섬유.' },
      { id: 'lora', kind: 'pod', inside: 'whip', name: 'LoRa 안테나 포드', angle: 246, level: 'control', dy: 38, w: 14, h: 100, d: 14, hole: 4,
        note: '포드 안에 약 8 cm 안테나를 기체 축과 나란히 세웁니다. 로켓 상태를 지상국으로 보냅니다. 기체 반대편으로는 신호가 약해집니다.',
        wires: [['gray', '제어층 E22의 IPEX 단자', '920 MHz 신호', '안테나 (동축선 하나)']],
        use: ['E22의 IPEX 단자에 동축선을 눌러 꽂고 테이프로 고정합니다.', '선은 구멍을 지나 포드 안 안테나로 갑니다. 급하게 꺾지 않습니다.', '안테나를 연결하기 전에는 전원을 켜지 않습니다. 모듈이 망가질 수 있습니다.'],
        ask: '선 구멍 지름 약 5 mm. 포드는 전파가 통하는 플라스틱이나 유리섬유.' },
      { id: 'sd', kind: 'hatch', name: 'SD카드 꺼내는 문', angle: 286, level: 'control', dy: 2, w: 22, h: 16, demo: ['문 닫기', '문 열기'],
        note: '로켓 옆면의 작은 문입니다. 열면 바로 안쪽에 microSD 카드가 있습니다. 비행 기록이 이 카드에 남아서, 착륙 후 분해하지 않고 꺼내려고 만듭니다.',
        use: ['전원을 끄고 나사 네 개를 풀어 뚜껑을 뗍니다.', '핀셋으로 카드를 잡아 똑바로 당겨 뺍니다.', '비행 전에는 카드를 넣고 테이프로 고정한 뒤 뚜껑을 닫습니다.'],
        ask: '약 22 × 16 mm로 뚫고 덮을 뚜껑과 작은 나사 네 개.' },
      { id: 'usb', kind: 'hatch', name: 'USB 꽂는 문', angle: 161, level: 'control', dy: 3, w: 24, h: 16, demo: ['케이블 빼고 문 닫기', '문 열고 USB 꽂기'],
        note: '로켓 옆면의 작은 문입니다. 열면 안쪽에 Pico 2의 USB 단자가 있습니다. 로켓을 분해하지 않고 노트북을 연결해 프로그램을 넣으려고 만듭니다.',
        use: ['나사 네 개를 풀어 뚜껑을 뗍니다.', '마이크로 USB 데이터 케이블을 꽂아 노트북에 연결합니다.', '펌웨어를 올리거나 값을 확인합니다.', 'E22, 센서, SD는 USB만으로 켜지지 않습니다. 함께 시험할 때는 배터리나 엄빌리컬도 연결합니다.'],
        ask: '약 24 × 16 mm로 뚫고 덮을 뚜껑과 작은 나사 네 개.' },
      { id: 'vent', kind: 'hole', name: '통기 구멍 4개', angle: 290, repeat: 4, level: 'sensor', dy: 4, d: 3,
        note: '센서층의 BMP388이 바깥 기압으로 고도를 재려면 공기가 통해야 합니다. 선은 연결하지 않습니다.',
        use: ['비행 전에 네 구멍이 막히지 않았는지 봅니다.', '칠하거나 테이프를 붙일 때 덮지 않습니다.'],
        ask: '같은 높이에 90° 간격으로 네 개. 지름은 칸 부피가 정해지면 계산합니다. 포드처럼 튀어나온 곳 바로 뒤는 피합니다.' },
      { id: 'bolt', kind: 'bolt', name: '고정 나사', angle: 270, repeat: 4, d: 5.5,
        note: '스택은 M3 봉으로 위아래 격벽에 묶여 있고, 이 나사가 격벽을 동체에 잡아 줍니다.',
        use: ['스택을 밀어 넣고 전원 핀 구멍이 맞는지 봅니다.', '바깥에서 나사를 조입니다.', '스택을 뺄 때는 이 나사부터 풉니다.'],
        ask: '격벽 두께와 재질, 나사 굵기와 개수.' }
    ],
    steps: ['포드 네 개를 동체에 붙이고 선을 구멍으로 넣어 안쪽에 약 150 mm 남깁니다.', '전원 핀을 꽂아 스위치를 끈 상태로, 배터리를 아래 칸에 끈으로 묶고 XT30을 꽂습니다.', '스택을 동체 입구에 대고 엄빌리컬, GPS, LED 플러그와 안테나 선을 꽂습니다.', '남는 선을 벽 쪽으로 정리하며 스택을 밀어 넣습니다.', '전원 핀이 레버를 누르는지 보고 고정 나사를 조입니다.', '카드와 USB를 확인하고 문 두 개를 닫습니다.', '발사대에서 엄빌리컬을 붙이고 전원 핀을 뽑습니다.']
  },
  battery: { name: '1S LiPo 1000mAh', w: 48, d: 30, h: 9 },
  connectors: [
    { where: '모든 층', layer: 'control', name: '2×20 적층 헤더 2.54mm', mount: 'TH', state: 'done', use: '층간 40핀 버스', note: 'Adafruit 2223 기준. 소켓 8.5mm, 핀 10mm. 직접 납땜합니다.' },
    { where: '전원층', layer: 'power', ref: 'J2', name: 'XT30PW-M', mount: 'TH', state: 'plan', use: '배터리 입력', note: '정격 15A. 쓰는 전류는 최대 약 0.5A입니다.' },
    { where: '전원층', layer: 'power', ref: 'SW1', name: 'OMRON SS-5GL', mount: 'MOD', state: 'plan', use: '전체 전원 켜고 끄기', note: '핀을 뽑으면 켜집니다. COM과 NC 단자를 씁니다.' },
    { where: '전원층', layer: 'power', ref: 'J3', name: 'JST XH 4핀 2.5mm', mount: 'TH', state: 'plan', use: '엄빌리컬', note: 'EXT_5V, GND, UMB_DET, GND' },
    { where: 'GPS층', layer: 'gps', ref: 'J2', name: 'JST XH 4핀 2.5mm', mount: 'TH', state: 'plan', use: 'GPS 외부 포드', note: '5V, GND, TX, RX' },
    { where: 'GPS층', layer: 'gps', ref: 'J3', name: 'JST XH 3핀 2.5mm', mount: 'TH', state: 'plan', use: '상태 LED 포드', note: '5V, 데이터, GND' },
    { where: '제어층', layer: 'control', ref: 'U2', name: 'IPEX 동축', mount: 'SMD', state: 'done', use: 'LoRa 안테나', note: 'E22 모듈에 달려 있습니다.' },
    { where: '제어층', layer: 'control', ref: 'J2', name: 'microSD Push-Pull 소켓', mount: 'SMD', state: 'done', use: '비행 기록', note: 'C961681' },
    { where: '제어층', layer: 'control', ref: 'U1', name: 'Micro USB', mount: 'SMD', state: 'done', use: '펌웨어 업로드, 디버그', note: 'Pico 2에 달려 있습니다.' }
  ],
  bus: [
    ['1, 2', 'VBAT'], ['3, 4, 37, 38', '3V3'], ['33, 34', '5V'], ['5, 6, 8, 12, 18, 31, 32, 39, 40', 'GND'], ['19, 20', 'GPS_TX, GPS_RX'], ['23, 24', 'I2C_SDA, I2C_SCL'],
    ['21', 'UMB_DET (제안, 원래 예비 A)'], ['22', '예비 B'], ['28', 'BUZZER'], ['35', 'LED_DATA'], ['25, 26, 29, 30', '점화 신호 (추후)']
  ],
  todo: [
    ['엄빌리컬', '전용 신호로 예비 핀 GP8(버스 21번)을 제안합니다. 자석 커넥터의 전류 규격과 떨어지는 힘은 판매처에 없어서 실물로 재야 합니다. 동아리 문서처럼 두 개로 이중화할지도 정해야 합니다.'],
    ['동체 안지름', '100 mm로 가정했습니다. 설계과에서 받은 값으로 바꾸면 장착 화면이 함께 바뀝니다.'],
    ['안테나와 GPS 자리', '외피가 탄소섬유라 외벽 포드로 그렸습니다. 무선 계획서의 1순위는 비전도성 노즈콘 안입니다.'],
    ['배터리 종류와 용량', '1S로 가정했습니다. 2S면 Pico 전원 입력과 전압 측정 회로를 바꿔야 합니다.'],
    ['배터리 커넥터', 'XT30을 제안합니다. 1S 배터리는 JST 단자로 나오는 제품이 많아 선을 바꾸거나 XT30 제품을 골라야 합니다.'],
    ['3.3V, 5V 컨버터', 'Pololu 모듈로 그렸습니다. 기판에 직접 올리는 칩으로 바꿀 수도 있습니다.'],
    ['전원 스위치', '핀을 뽑아 켜는 방식을 제안합니다. 진동에서 접점이 떨어지지 않는지 시험해야 합니다.'],
    ['LED 전원', '5V로 바꾸기를 제안합니다. 막대 모듈은 4V 이상, 74AHCT는 4.5V 이상이 필요해서 배터리 전압(3.0~4.2V)으로는 규격에 못 미칩니다. 스펙 문서에는 VBAT로 되어 있습니다.'],
    ['상태 LED와 부저', '부저 사용 여부와 어느 층에 둘지 정해야 합니다.'],
    ['장착 구멍', 'M3 네 개를 0°, 90°, 180°, 270°에 두는 안을 설계과와 확정해야 합니다.'],
    ['점화층', '담당자에게 정보를 받은 뒤 추가합니다. 지금은 자리만 비워 두었습니다.']
  ],
  buyDate: '2026-12-31',
  // [이름, 수량, 개당 가격(부가세 별도), 링크, ok(규격 확인)/test(더 확인), 확인한 내용, 무엇인지, 데이터시트]. 고치면 README.md의 표도 함께 고친다
  buy: [
 [
  "상태 LED",
  [
   [
    "WS2812B 8개 막대 모듈 (SZH-LD085)",
    "1개",
    "900원",
    "https://www.devicemart.co.kr/goods/view?no=1326929",
    "ok",
    "길이 57 mm, 4~7 V. LED 데이터시트는 3.5~5.3 V라서 5 V를 넣으면 둘 다 맞습니다. 호환품이라 색 순서가 제각각일 수 있으니 받으면 먼저 켜 봅니다.",
    "로켓 상태를 색으로 보여 주는 LED 막대. 동체 바깥 포드에 넣습니다.",
    "https://cdn-shop.adafruit.com/datasheets/WS2812B.pdf"
   ],
   [
    "74AHCT125 레벨 변환",
    "1개",
    "2,800원",
    "https://www.devicemart.co.kr/goods/view?no=15818914",
    "ok",
    "4.5~5.5 V. Pico의 3.3 V 신호를 5 V로 올립니다. 시험용 DIP이며, 기판에는 작은 74AHCT1G125를 씁니다.",
    "Pico의 약한 신호(3.3 V)를 LED가 알아듣는 5 V로 키우는 칩. GPS층.",
    "https://www.ti.com/lit/ds/symlink/sn74ahct125.pdf"
   ]
  ]
 ],
 [
  "전원 스위치",
  [
   [
    "OMRON SS-5GL",
    "1개",
    "980원",
    "https://www.devicemart.co.kr/goods/view?no=12719431",
    "ok",
    "직류 30 V에서 4 A. 우리는 약 0.5 A입니다. 누르는 힘은 데이터시트 0.49 N, 판매 페이지 1.47 N으로 달라 받아서 확인합니다. 핀(지름 3 mm)은 따로 구합니다.",
    "핀을 뽑으면 전원이 켜지는 작은 레버 스위치. 전원층.",
    "https://omronfs.omron.com/en_US/ecb/products/pdf/en-ss.pdf"
   ]
  ]
 ],
 [
  "엄빌리컬",
  [
   [
    "Adafruit 5413 자석 커넥터 5접점, 암수 한 쌍",
    "1쌍",
    "12,700원",
    "https://www.devicemart.co.kr/goods/view?no=15777669",
    "test",
    "간격 2.54 mm, 약 20.1 × 4.2 mm. 해외 배송 약 2주. 전류 규격과 떨어지는 힘은 찾지 못했습니다. 0.5 A를 흘려 발열과 떨어지는 힘을 재고 나서 확정합니다.",
    "발사대와 로켓을 잇고, 로켓이 올라가면 떨어지는 자석 커넥터. 엄빌리컬 포드.",
    ""
   ]
  ]
 ],
 [
  "기판과 선을 잇는 커넥터 (JST XH, 2.5 mm)",
  [
   [
    "S4B-XH-A 기판용 4핀, 옆으로 꽂음",
    "2개",
    "약 180원",
    "https://www.devicemart.co.kr/goods/search?keyword_log_flag=Y&search_text=S4B-XH-A",
    "ok",
    "3 A, 250 V. 링크 화면 아래쪽 LCSC 항목에서 S4B-XH-A(LF)(SN)를 고릅니다. 5개부터 살 수 있습니다. 맨 위 상품은 500개부터입니다.",
    "기판에 납땜하는 4핀 소켓. 엄빌리컬과 GPS 선을 꽂습니다.",
    "https://www.jst.com/wp-content/uploads/2021/01/eXH-new.pdf"
   ],
   [
    "S3B-XH-A 기판용 3핀, 옆으로 꽂음",
    "1개",
    "약 190원",
    "https://www.devicemart.co.kr/goods/search?keyword_log_flag=Y&search_text=S3B-XH-A",
    "ok",
    "3 A, 250 V. 링크 화면 아래쪽 LCSC 항목에서 S3B-XH-A(LF)(SN)를 고릅니다. 10개부터 살 수 있습니다. 맨 위 상품은 품절입니다.",
    "기판에 납땜하는 3핀 소켓. LED 선을 꽂습니다.",
    "https://www.jst.com/wp-content/uploads/2021/01/eXH-new.pdf"
   ],
   [
    "XHP-4 선 쪽 4핀 하우징",
    "2개",
    "80원",
    "https://www.devicemart.co.kr/goods/view?no=10916095",
    "ok",
    "10개부터 주문. S4B-XH-A와 짝입니다.",
    "4핀 소켓에 꽂는 선 쪽 플라스틱 플러그.",
    "https://www.jst.com/wp-content/uploads/2021/01/eXH-new.pdf"
   ],
   [
    "XHP-3 선 쪽 3핀 하우징",
    "1개",
    "60원",
    "https://www.devicemart.co.kr/goods/view?no=10916094",
    "ok",
    "10개부터 주문. S3B-XH-A와 짝입니다.",
    "3핀 소켓에 꽂는 선 쪽 플라스틱 플러그.",
    "https://www.jst.com/wp-content/uploads/2021/01/eXH-new.pdf"
   ],
   [
    "SXH-001T-P0.6 압착 단자",
    "11개",
    "30원",
    "https://www.devicemart.co.kr/goods/search?keyword_log_flag=Y&search_text=SXH-001T-P0.6",
    "ok",
    "100개부터 주문. 전선 굵기 AWG 22~28. 전용 압착기가 필요하고, 없으면 압착된 XH 케이블을 삽니다.",
    "전선 끝에 눌러 붙여 플러그 안에 끼우는 금속 단자.",
    "https://www.jst.com/wp-content/uploads/2021/01/eXH-new.pdf"
   ],
   [
    "24AWG 실리콘 전선 6색",
    "1세트",
    "24,000원",
    "https://www.devicemart.co.kr/goods/view?no=12375538",
    "ok",
    "XH 단자의 AWG 22~28 범위 안입니다. 동아리에 있으면 살 필요가 없습니다.",
    "기판에서 포드까지 가는 전선.",
    ""
   ]
  ]
 ],
 [
  "배터리",
  [
   [
    "XT30PW-M 기판용",
    "1개",
    "690원",
    "https://www.devicemart.co.kr/goods/view?no=15706702",
    "ok",
    "옆으로 꽂는 수 커넥터. 우리 전류는 약 0.5 A라 여유가 큽니다.",
    "배터리를 꽂는 기판용 노란 커넥터. 전원층.",
    "https://datasheet.lcsc.com/datasheet/pdf/f40c503d729038bd14858056d73ccb74.pdf?productCode=C431092"
   ],
   [
    "XT30U 암수 세트",
    "1세트",
    "1,000원",
    "https://www.devicemart.co.kr/goods/view?no=1153502",
    "ok",
    "15 A, AWG 16~20. 암 커넥터를 배터리 선에 납땜합니다.",
    "배터리 선에 다는 짝 커넥터.",
    ""
   ],
   [
    "1S 3.7 V 1000 mAh KC인증 (TW102050)",
    "1개",
    "6,000원 표시",
    "https://www.devicemart.co.kr/goods/view?no=15282246",
    "test",
    "20 × 50 × 10 mm. 커넥터가 Molex 1.25 mm라 XT30으로 바꿔야 합니다. 연속 방전 전류와 보호회로는 판매처에 물어봅니다.",
    "로켓 전체에 전기를 주는 배터리. 스택 맨 아래 칸.",
    ""
   ]
  ]
 ],
 [
  "GPS와 LoRa 안테나",
  [
   [
    "Beitian BE-220",
    "1개",
    "25,000원",
    "https://www.devicemart.co.kr/goods/view?no=15139405",
    "ok",
    "3.6~5.5 V라 5 V를 넣어도 됩니다. 이미 가지고 있으면 사지 않습니다.",
    "로켓 위치를 알려 주는 GPS 모듈. GPS 포드.",
    ""
   ],
   [
    "HELTEC U.FL 스틱 안테나 915 MHz",
    "1개",
    "4,500원",
    "https://www.devicemart.co.kr/goods/view?no=14898693",
    "test",
    "50 Ω. 920 MHz대에 가깝지만 길이와 정확한 대역은 확인해야 합니다. E22 설명서에는 단자가 IPEX라고만 나와서 1세대가 맞는지 실물로 확인합니다.",
    "로켓 상태를 지상국으로 보내는 무선 안테나. LoRa 포드.",
    ""
   ]
  ]
 ]
]
};
