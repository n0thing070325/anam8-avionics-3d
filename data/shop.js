// 부품 구매 정보. 고친 뒤 python tools/readme_table.py 를 실행하면 README의 표도 바뀐다.
// solder: jlc(JLCPCB에서 납땜돼 옴) / hand(직접 납땜) / plug(꽂거나 끼움) / bolt(나사로 조립).  ok: 1 규격 맞음, 0 더 확인
window.SHOP_DATE = '2026-12-31';
window.SHOP = {
 "pillar11": {
  "group": "층을 잇는 기둥과 나사",
  "name": "Harwin R30-3001102 황동 기둥 M3 × 11 mm",
  "what": "층과 층 사이를 잡아 주는 금속 기둥입니다. 한쪽은 수나사, 한쪽은 암나사라 층마다 이어서 돌려 끼웁니다.",
  "use": "층 사이마다 4개",
  "qty": "12개 (네 층 기준). 점화층이 들어오면 추가",
  "price": "1,060~1,520원 (디바이스마트 기준)",
  "stock": "28,855개 (Mouser), 23,746개 (DigiKey), 4,002개 (Element14)",
  "where": "제조사 화면 (판매처 목록 있음)",
  "url": "https://www.harwin.com/products/R30-3001102",
  "doc": "https://content.harwin.com/asset/2e1cf175-8994-4cc5-9d06-7773afee3fca/DRG-01997-Technical-Drawing-Datasheet-R30-300-pdf.pdf",
  "ok": 1,
  "check": "몸체 11 mm로 층간 간격과 같습니다. 육각 5 mm, 수나사 6 mm. 황동은 자석에 붙지 않아 방향 센서를 방해하지 않습니다. 강철 기둥은 쓰지 않습니다. 금속이라 합선될 수 있어, 제어층은 구멍 중심에서 4.5 mm 안에 구리를 두지 않았습니다. 다른 층도 똑같이 합니다.",
  "solder": "bolt",
  "how": [
   "역할: 위아래 기판을 11 mm 간격으로 벌려 놓고 단단히 묶습니다. 발사할 때의 충격을 커넥터 대신 받습니다.",
   "수나사가 위로 가게 세웁니다. 기판 구멍에 수나사를 올리고, 그 위에 다음 기둥을 돌려 끼웁니다.",
   "층마다 네 개를 모두 가볍게 끼운 뒤, 대각선 순서로 조금씩 조입니다.",
   "황동은 무르니 손으로 끝까지 돌린 다음 5.0 mm 스패너로 살짝만 더 조입니다."
  ],
  "alt": [
   "디바이스마트 검색",
   "https://www.devicemart.co.kr/goods/search?keyword_log_flag=Y&search_text=R30-3001102"
  ]
 },
 "pillar30": {
  "group": "층을 잇는 기둥과 나사",
  "name": "Harwin R30-3003002 황동 기둥 M3 × 30 mm",
  "what": "전원층과 배터리 받침판 사이를 잡아 주는 긴 금속 기둥입니다.",
  "use": "배터리 칸",
  "qty": "4개",
  "price": "1,620~2,260원 (디바이스마트 기준)",
  "stock": "4,464개 (Mouser), 3,324개 (DigiKey), 4,169개 (Element14)",
  "where": "제조사 화면 (판매처 목록 있음)",
  "url": "https://www.harwin.com/products/R30-3003002",
  "doc": "https://content.harwin.com/asset/2e1cf175-8994-4cc5-9d06-7773afee3fca/DRG-01997-Technical-Drawing-Datasheet-R30-300-pdf.pdf",
  "ok": 0,
  "check": "지금 3D의 배터리 칸 높이(30 mm)에 맞춘 길이입니다. 모터 점화층이 이 사이에 들어오면 길이가 바뀌니 칸 높이가 정해진 뒤에 삽니다.",
  "solder": "bolt",
  "how": [
   "역할: 전원층을 배터리 위로 띄우고, 스택 전체의 무게를 배터리 받침판에 전달합니다.",
   "받침판 아래에서 렌치볼트로 고정하고, 위쪽 수나사는 전원층 구멍으로 올립니다.",
   "그 위에 11 mm 기둥이 이어집니다."
  ],
  "alt": [
   "디바이스마트 검색",
   "https://www.devicemart.co.kr/goods/search?keyword_log_flag=Y&search_text=R30-3003002"
  ]
 },
 "nut": {
  "group": "층을 잇는 기둥과 나사",
  "name": "스테인리스 나일론 너트 M3",
  "what": "맨 위 기판 위에서 기둥의 수나사를 잠급니다. 안쪽 나일론이 진동에 풀리는 것을 막습니다.",
  "use": "GPS층 윗면",
  "qty": "4개",
  "price": "30원",
  "stock": "구매 가능 (5개부터, 약 3일)",
  "where": "디바이스마트",
  "url": "https://www.devicemart.co.kr/goods/view?no=10893683",
  "doc": "",
  "ok": 1,
  "check": "기둥 수나사가 기판 위로 약 4.4 mm 나와서 너트(약 4 mm)가 물립니다. 와셔를 끼우면 모자랍니다.",
  "solder": "bolt",
  "how": [
   "맨 위 GPS층까지 쌓은 뒤 네 개를 대각선 순서로 조입니다.",
   "나일론 너트는 여러 번 풀면 잠기는 힘이 약해지니, 비행 전에는 새것을 씁니다."
  ]
 },
 "bolt": {
  "group": "층을 잇는 기둥과 나사",
  "name": "스테인리스 렌치볼트 M3 × 8 mm",
  "what": "배터리 받침판 아래에서 긴 기둥을 잠급니다.",
  "use": "배터리 받침판 아랫면",
  "qty": "4개",
  "price": "40원",
  "stock": "구매 가능 (5개부터, 약 3일)",
  "where": "디바이스마트",
  "url": "https://www.devicemart.co.kr/goods/view?no=10912489",
  "doc": "",
  "ok": 1,
  "check": "받침판을 2 mm로 보면 암나사에 6 mm 들어갑니다. 풀리지 않게 나사 고정제를 조금 바릅니다.",
  "solder": "bolt"
 },
 "header": {
  "group": "층간 커넥터",
  "name": "Adafruit 2223 적층 헤더 2×20",
  "what": "층끼리 전기와 신호를 주고받는 40핀 커넥터입니다. 위로 핀, 아래로 소켓이 나와 층층이 꽂힙니다.",
  "use": "모든 층",
  "qty": "층마다 1개 (4개)",
  "price": "5,400원",
  "stock": "구매 가능 (해외, 약 2주)",
  "where": "디바이스마트",
  "url": "https://www.devicemart.co.kr/goods/view?no=14601264",
  "doc": "https://cdn-shop.adafruit.com/product-files/2223/P2223+C21534-001_double_row__1_new+square.pdf",
  "ok": 1,
  "check": "2.54 mm 간격, 소켓 높이 8.5 mm. 층간 간격 11 mm의 기준입니다. 납땜은 짝을 꽂아 정렬한 채로 합니다.",
  "solder": "hand",
  "how": [
   "역할: 전원과 신호가 층 사이를 오가는 길입니다. 힘을 받는 부품이 아니라서 힘은 기둥이 받습니다.",
   "층을 뺄 때는 양쪽을 번갈아 조금씩 들어 올립니다. 한쪽만 들면 핀이 휩니다.",
   "1번 핀 방향을 꼭 맞춥니다. 반대로 꽂으면 배터리 전압이 신호선으로 들어가 부품이 망가질 수 있습니다."
  ],
  "alt": [
   "Adafruit",
   "https://www.adafruit.com/product/2223"
  ]
 },
 "pico2": {
  "group": "제어층",
  "name": "Raspberry Pi Pico 2",
  "what": "센서를 읽고 기록하고 무선으로 보내는, 로켓의 두뇌가 되는 컴퓨터 보드입니다.",
  "use": "제어층 U1",
  "qty": "1개",
  "price": "6,800원 (할인가)",
  "stock": "구매 가능 (1~2일)",
  "where": "디바이스마트",
  "url": "https://www.devicemart.co.kr/goods/view?no=15540884",
  "doc": "https://datasheets.raspberrypi.com/pico/pico-2-datasheet.pdf",
  "ok": 1,
  "check": "헤더가 없는 기본형을 삽니다. 전원 입력은 5.5 V까지입니다.",
  "solder": "hand"
 },
 "e22": {
  "group": "제어층",
  "name": "EBYTE E22-900M22S",
  "what": "로켓 상태를 지상국으로 보내는 LoRa 무선 모듈입니다.",
  "use": "제어층 U2",
  "qty": "1개",
  "price": "약 $7.9",
  "stock": "JLCPCB 재고 887개. 직접 구매하는 곳의 재고는 확인하지 못했습니다",
  "where": "Tindie (해외, 제조사 상점)",
  "url": "https://www.tindie.com/products/ebyteiot/e22-900m22s-sx1262-900mhz-new-lora-module/",
  "doc": "https://www.cdebyte.com/pdf-down.aspx?id=1822",
  "ok": 1,
  "check": "국내 판매처를 찾지 못했습니다. 이름이 비슷한 M30S, M33S는 다른 제품입니다.",
  "solder": "jlc",
  "alt": [
   "제조사 화면",
   "https://www.cdebyte.com/products/E22-900M22S"
  ],
  "how": [
   "동그랗고 작은 금색 IPEX 단자에 안테나 플러그를 눌러 꽂습니다. 이 단자가 안테나로 나가는 문입니다.",
   "안테나를 꽂기 전에는 전원을 켜지 않습니다. 안테나 없이 송신하면 모듈이 망가질 수 있습니다.",
   "지상국과 주파수(922.1 MHz), 대역폭(125 kHz), 확산 계수(SF7)를 똑같이 맞춥니다.",
   "JLCPCB에서 온 모듈은 안테나 길이 IPEX 쪽으로 되어 있는지 짧은 거리 통신으로 먼저 확인합니다."
  ]
 },
 "sd": {
  "group": "제어층",
  "name": "TF-020 microSD 소켓",
  "what": "비행 기록을 남기는 microSD 카드를 꽂는 자리입니다.",
  "use": "제어층 J2",
  "qty": "1개",
  "price": "470원 (디바이스마트 기준)",
  "stock": "JLCPCB 재고 530개, 디바이스마트 530개",
  "where": "LCSC (JLCPCB와 같은 회사)",
  "url": "https://www.lcsc.com/product-detail/C961681.html",
  "doc": "https://datasheet.lcsc.com/datasheet/pdf/3ca602b61d21fc7aae9196e6734cf2a8.pdf?productCode=C961681",
  "ok": 1,
  "check": "재고가 적은 편이라 주문 직전에 다시 봅니다. 5개부터 살 수 있습니다.",
  "solder": "jlc",
  "alt": [
   "디바이스마트 검색",
   "https://www.devicemart.co.kr/goods/search?keyword_log_flag=Y&search_text=TF-020"
  ]
 },
 "c100u": {
  "group": "제어층",
  "name": "100 µF 16 V 전해 커패시터 (RVT16V100M5X5)",
  "what": "무선 송신 순간에 전압이 떨어지지 않게 전기를 잠깐 모아 두는 부품입니다.",
  "use": "제어층 C5",
  "qty": "1개",
  "price": "100원 (디바이스마트 기준)",
  "stock": "JLCPCB 재고 74,747개, 디바이스마트 74,740개",
  "where": "LCSC (JLCPCB와 같은 회사)",
  "url": "https://www.lcsc.com/product-detail/C51953428.html",
  "doc": "https://datasheet.lcsc.com/datasheet/pdf/31f473d644796efe76adcd9c62d783d1.pdf?productCode=C51953428",
  "ok": 1,
  "check": "16 V까지 견딥니다. 우리 전압은 3.3 V입니다. 10개부터 살 수 있습니다.",
  "solder": "jlc",
  "alt": [
   "디바이스마트 검색",
   "https://www.devicemart.co.kr/goods/search?keyword_log_flag=Y&search_text=RVT16V100M5X5"
  ]
 },
 "diode": {
  "group": "제어층",
  "name": "B5819W 쇼트키 다이오드",
  "what": "USB를 꽂았을 때 전기가 배터리 쪽으로 거꾸로 흐르지 않게 막는 부품입니다.",
  "use": "제어층 D1",
  "qty": "1개",
  "price": "70~80원 (디바이스마트 기준)",
  "stock": "JLCPCB 재고 1,321,432개, 디바이스마트 784,560개",
  "where": "LCSC (JLCPCB와 같은 회사)",
  "url": "https://www.lcsc.com/product-detail/C8598.html",
  "doc": "https://datasheet.lcsc.com/datasheet/pdf/4ac2c059be7c462694ab0715ce987a85.pdf?productCode=C8598",
  "ok": 1,
  "check": "20개부터 살 수 있습니다.",
  "solder": "jlc",
  "alt": [
   "디바이스마트 검색",
   "https://www.devicemart.co.kr/goods/search?keyword_log_flag=Y&search_text=B5819W%20SL"
  ]
 },
 "c100n": {
  "group": "제어층",
  "name": "100 nF 커패시터 0805 (CL21B104KBCNNNC)",
  "what": "칩 바로 옆에서 전원의 잡음을 줄이는 부품입니다.",
  "use": "제어층 C1, C2, C6",
  "qty": "3개",
  "price": "30~160원 (디바이스마트 기준)",
  "stock": "JLCPCB 재고 524,032개, 디바이스마트 18,820개",
  "where": "LCSC (JLCPCB와 같은 회사)",
  "url": "https://www.lcsc.com/product-detail/C1711.html",
  "doc": "https://datasheet.lcsc.com/datasheet/pdf/02336ea48ea44ca18c72517dd3cb7b47.pdf?productCode=C1711",
  "ok": 1,
  "check": "50 V, X7R.",
  "solder": "jlc",
  "alt": [
   "디바이스마트 검색",
   "https://www.devicemart.co.kr/goods/search?keyword_log_flag=Y&search_text=CL21B104KBCNNNC"
  ]
 },
 "c10u": {
  "group": "제어층",
  "name": "10 µF 커패시터 0805 (0805X5R106K160NT)",
  "what": "칩에 들어가는 전원을 안정시키는 부품입니다.",
  "use": "제어층 C3, C4",
  "qty": "2개",
  "price": "170원 (디바이스마트 기준)",
  "stock": "JLCPCB 재고 2,650개, 디바이스마트 2,600개",
  "where": "LCSC (JLCPCB와 같은 회사)",
  "url": "https://www.lcsc.com/product-detail/C48579580.html",
  "doc": "https://datasheet.lcsc.com/datasheet/pdf/a69b3b772561a9c370fc9515b9f5c34f.pdf?productCode=C48579580",
  "ok": 1,
  "check": "16 V, X5R. 10개부터 살 수 있습니다.",
  "solder": "jlc",
  "alt": [
   "디바이스마트 검색",
   "https://www.devicemart.co.kr/goods/search?keyword_log_flag=Y&search_text=0805X5R106K160NT"
  ]
 },
 "r100k": {
  "group": "제어층",
  "name": "100 kΩ 저항 0805 (0805W8F1003T5E)",
  "what": "배터리 전압을 반으로 나눠서 Pico가 잴 수 있게 하는 부품입니다.",
  "use": "제어층 R1, R2",
  "qty": "2개",
  "price": "10~20원 (디바이스마트 기준)",
  "stock": "JLCPCB 재고 3,131,461개, 디바이스마트 1,271,700개",
  "where": "LCSC (JLCPCB와 같은 회사)",
  "url": "https://www.lcsc.com/product-detail/C149504.html",
  "doc": "https://datasheet.lcsc.com/datasheet/pdf/0a975aaa49b7c97f38a963127be4a823.pdf?productCode=C149504",
  "ok": 1,
  "check": "오차 1%. 100개부터 살 수 있습니다.",
  "solder": "jlc",
  "alt": [
   "디바이스마트 검색",
   "https://www.devicemart.co.kr/goods/search?keyword_log_flag=Y&search_text=0805W8F1003T5E"
  ]
 },
 "r10k": {
  "group": "제어층",
  "name": "10 kΩ 저항 0805 (0805W8F1002T5E)",
  "what": "SD카드 선택 신호가 떠 있지 않게 잡아 주는 풀업 저항입니다.",
  "use": "제어층 R3",
  "qty": "1개",
  "price": "10~20원 (디바이스마트 기준)",
  "stock": "JLCPCB 재고 33,850,855개, 디바이스마트 22,501,600개",
  "where": "LCSC (JLCPCB와 같은 회사)",
  "url": "https://www.lcsc.com/product-detail/C17414.html",
  "doc": "https://datasheet.lcsc.com/datasheet/pdf/0a975aaa49b7c97f38a963127be4a823.pdf?productCode=C17414",
  "ok": 1,
  "check": "오차 1%.",
  "solder": "jlc",
  "alt": [
   "디바이스마트 검색",
   "https://www.devicemart.co.kr/goods/search?keyword_log_flag=Y&search_text=0805W8F1002T5E"
  ]
 },
 "bmp388": {
  "group": "센서층",
  "name": "Adafruit BMP388 모듈",
  "what": "기압을 재서 고도를 알아내는 센서입니다.",
  "use": "센서층 U1",
  "qty": "1개",
  "price": "18,100원",
  "stock": "구매 가능 (해외, 약 2주)",
  "where": "디바이스마트",
  "url": "https://www.devicemart.co.kr/goods/view?no=15258310",
  "doc": "https://www.bosch-sensortec.com/media/boschsensortec/downloads/datasheets/bst-bmp388-ds001.pdf",
  "ok": 1,
  "check": "I2C 주소 0x77. 이미 가지고 있으면 사지 않습니다.",
  "solder": "hand",
  "alt": [
   "Adafruit",
   "https://www.adafruit.com/product/3966"
  ]
 },
 "bno055": {
  "group": "센서층",
  "name": "Adafruit BNO055 모듈 (2472)",
  "what": "로켓이 어느 쪽으로 기울었는지 재는 센서입니다.",
  "use": "센서층 U2",
  "qty": "1개",
  "price": "63,500원",
  "stock": "구매 가능 (해외, 약 2주)",
  "where": "디바이스마트",
  "url": "https://www.devicemart.co.kr/goods/view?no=1271885",
  "doc": "https://www.bosch-sensortec.com/media/boschsensortec/downloads/datasheets/bst-bno055-ds000.pdf",
  "ok": 1,
  "check": "I2C 주소 0x28. 자기 센서가 들어 있어 강철이나 자석을 가까이 두지 않습니다. 이미 가지고 있으면 사지 않습니다.",
  "solder": "hand",
  "alt": [
   "Adafruit",
   "https://www.adafruit.com/product/2472"
  ]
 },
 "ssw": {
  "group": "전원층",
  "name": "OMRON SS-5GL",
  "what": "핀을 뽑으면 전원이 켜지는 작은 레버 스위치입니다.",
  "use": "전원층 SW1",
  "qty": "1개",
  "price": "980원",
  "stock": "구매 가능 (약 1주)",
  "where": "디바이스마트",
  "url": "https://www.devicemart.co.kr/goods/view?no=12719431",
  "doc": "https://omronfs.omron.com/en_US/ecb/products/pdf/en-ss.pdf",
  "ok": 1,
  "check": "직류 30 V에서 4 A까지. 우리는 약 0.5 A입니다. 누르는 힘은 데이터시트 0.49 N, 판매 페이지 1.47 N으로 달라 받아서 확인합니다. 핀(지름 3 mm)은 따로 구합니다.",
  "solder": "hand"
 },
 "buck33": {
  "group": "전원층",
  "name": "Pololu S9V11F3S5",
  "what": "배터리 전압을 3.3 V로 바꾸는 모듈입니다.",
  "use": "전원층 U1",
  "qty": "1개",
  "price": "12,800원",
  "stock": "구매 가능 (해외, 약 1주)",
  "where": "디바이스마트",
  "url": "https://www.devicemart.co.kr/goods/view?no=15855388",
  "doc": "https://www.pololu.com/product/2872",
  "ok": 1,
  "check": "입력 2~16 V. 이름 끝에 C3이나 CMA가 붙은 것은 다른 제품입니다.",
  "solder": "hand",
  "alt": [
   "Pololu",
   "https://www.pololu.com/product/2872"
  ]
 },
 "boost5": {
  "group": "전원층",
  "name": "Pololu U3V16F5",
  "what": "배터리 전압을 5 V로 올리는 모듈입니다. GPS와 LED가 씁니다.",
  "use": "전원층 U3",
  "qty": "1개",
  "price": "11,200원",
  "stock": "구매 가능 (해외, 약 1주)",
  "where": "디바이스마트",
  "url": "https://www.devicemart.co.kr/goods/view?no=14888158",
  "doc": "https://www.pololu.com/product/4941",
  "ok": 1,
  "check": "GPS와 LED 전류를 합쳐도 되는지는 전원층 회로를 설계할 때 계산합니다.",
  "solder": "hand",
  "alt": [
   "Pololu",
   "https://www.pololu.com/product/4941"
  ]
 },
 "xt30pw": {
  "group": "전원층",
  "name": "Amass XT30PW-M",
  "what": "배터리를 꽂는 기판용 노란 커넥터입니다.",
  "use": "전원층 J2",
  "qty": "1개",
  "price": "690원",
  "stock": "구매 가능 (1~2일)",
  "where": "디바이스마트",
  "url": "https://www.devicemart.co.kr/goods/view?no=15706702",
  "doc": "https://datasheet.lcsc.com/datasheet/pdf/f40c503d729038bd14858056d73ccb74.pdf?productCode=C431092",
  "ok": 1,
  "check": "우리 전류는 약 0.5 A라 여유가 큽니다.",
  "solder": "hand"
 },
 "xt30u": {
  "group": "전원층",
  "name": "Amass XT30U 암수 세트",
  "what": "배터리 선에 다는 짝 커넥터입니다. 암 커넥터를 씁니다.",
  "use": "배터리 선",
  "qty": "1세트",
  "price": "1,000원",
  "stock": "구매 가능 (1~2일)",
  "where": "디바이스마트",
  "url": "https://www.devicemart.co.kr/goods/view?no=1153502",
  "doc": "",
  "ok": 1,
  "check": "15 A, 전선 AWG 16~20.",
  "solder": "hand",
  "nodoc": "제조사 데이터시트를 찾지 못했습니다. 상품 화면의 규격을 봅니다."
 },
 "battery": {
  "group": "전원층",
  "name": "1S 3.7 V 1000 mAh KC인증 (TW102050)",
  "what": "로켓 전체에 전기를 주는 리튬폴리머 배터리입니다.",
  "use": "스택 맨 아래 칸",
  "qty": "1개",
  "price": "4,000원 (할인가)",
  "stock": "구매 가능 (1~2일)",
  "where": "디바이스마트",
  "url": "https://www.devicemart.co.kr/goods/view?no=15282246",
  "doc": "",
  "ok": 0,
  "check": "20 × 50 × 10 mm. 커넥터가 Molex 1.25 mm라 XT30으로 바꿔야 합니다. 연속 방전 전류와 보호회로는 판매처에 물어봅니다.",
  "solder": "plug",
  "nodoc": "제조사 데이터시트를 찾지 못했습니다. 상품 화면의 규격을 봅니다."
 },
 "ledbar": {
  "group": "동체 바깥 (LED, 엄빌리컬, GPS, 안테나)",
  "name": "WS2812B 8개 막대 모듈 (SZH-LD085)",
  "what": "로켓 상태를 색으로 보여 주는 LED 막대입니다.",
  "use": "LED 포드",
  "qty": "1개",
  "price": "900원",
  "stock": "구매 가능 (2~3일)",
  "where": "디바이스마트",
  "url": "https://www.devicemart.co.kr/goods/view?no=1326929",
  "doc": "https://cdn-shop.adafruit.com/datasheets/WS2812B.pdf",
  "ok": 1,
  "check": "길이 57 mm, 4~7 V. LED 데이터시트는 3.5~5.3 V라서 5 V를 넣으면 둘 다 맞습니다. 색 순서가 제각각일 수 있으니 받으면 먼저 켜 봅니다.",
  "solder": "hand"
 },
 "ahct": {
  "group": "동체 바깥 (LED, 엄빌리컬, GPS, 안테나)",
  "name": "74AHCT1G125 (SN74AHCT1G125DBVR)",
  "what": "Pico의 3.3 V 신호를 LED가 알아듣는 5 V로 키우는 칩입니다.",
  "use": "GPS층 U2",
  "qty": "1개",
  "price": "220~270원 (디바이스마트 기준)",
  "stock": "JLCPCB 재고 8,508개, 디바이스마트 44,121개",
  "where": "LCSC (JLCPCB와 같은 회사)",
  "url": "https://www.lcsc.com/product-detail/C7484.html",
  "doc": "https://www.ti.com/lit/ds/symlink/sn74ahct1g125.pdf",
  "ok": 1,
  "check": "4.5~5.5 V. 이 크기는 손으로 납땜하기 어려워 조립을 맡깁니다.",
  "solder": "jlc",
  "alt": [
   "디바이스마트 검색",
   "https://www.devicemart.co.kr/goods/search?keyword_log_flag=Y&search_text=SN74AHCT1G125DBVR"
  ]
 },
 "magnet": {
  "group": "동체 바깥 (LED, 엄빌리컬, GPS, 안테나)",
  "name": "Adafruit 5413 자석 커넥터 5접점, 암수 한 쌍",
  "what": "발사대와 로켓을 잇고, 로켓이 올라가면 저절로 떨어지는 커넥터입니다.",
  "use": "엄빌리컬 포드",
  "qty": "1쌍",
  "price": "12,700원",
  "stock": "구매 가능 (해외, 약 2주)",
  "where": "디바이스마트",
  "url": "https://www.devicemart.co.kr/goods/view?no=15777669",
  "doc": "https://www.adafruit.com/product/5413",
  "ok": 0,
  "check": "간격 2.54 mm, 약 20.1 × 4.2 mm. 전류 규격과 떨어지는 힘은 찾지 못했습니다. 0.5 A를 흘려 발열과 떨어지는 힘을 재고 확정합니다. 자석이라 방향 센서에 영향이 있는지도 함께 봅니다.",
  "solder": "hand",
  "alt": [
   "Adafruit",
   "https://www.adafruit.com/product/5413"
  ]
 },
 "gpsmod": {
  "group": "동체 바깥 (LED, 엄빌리컬, GPS, 안테나)",
  "name": "Beitian BE-220",
  "what": "로켓의 위치를 알려 주는 GPS 모듈입니다.",
  "use": "GPS 포드",
  "qty": "1개",
  "price": "25,000원",
  "stock": "구매 가능 (1~2일)",
  "where": "디바이스마트",
  "url": "https://www.devicemart.co.kr/goods/view?no=15139405",
  "doc": "",
  "ok": 1,
  "check": "3.6~5.5 V라 5 V를 넣어도 됩니다. 이미 가지고 있으면 사지 않습니다.",
  "solder": "hand",
  "nodoc": "제조사 데이터시트를 찾지 못했습니다. 상품 화면의 규격을 봅니다."
 },
 "ant": {
  "group": "동체 바깥 (LED, 엄빌리컬, GPS, 안테나)",
  "name": "HELTEC LoRa 안테나 2 dBi (868~915 MHz, IPEX-1)",
  "what": "로켓 상태를 지상국으로 보내는 비지향성 안테나입니다. 길이 45 mm 막대에 10 cm 동축선과 IPEX-1 플러그가 이미 달려 있습니다.",
  "use": "LoRa 포드",
  "qty": "1개",
  "price": "3,500원",
  "stock": "구매 가능 (해외, 약 1주, 반품 불가)",
  "where": "디바이스마트",
  "url": "https://www.devicemart.co.kr/goods/view?no=14898702",
  "doc": "",
  "ok": 0,
  "check": "50 Ω, 세로 편파, 1.13 mm 동축선 10 cm. 팀 무선 계획서의 2 dBi, 케이블 15 cm 이내 조건과 맞습니다. 다만 규격은 915 MHz까지이고 우리는 922.1 MHz를 쓰니 거리 시험으로 확인합니다. E22 설명서에는 IPEX라고만 적혀 있어, 받으면 딸깍 끼워지는지부터 봅니다.",
  "solder": "plug",
  "alt": [
   "3 dBi 막대형 (4,500원, 국내 2~3일)",
   "https://www.devicemart.co.kr/goods/view?no=14898693"
  ],
  "how": [
   "비지향성은 옆으로 모든 방향에 고르게 전파를 보낸다는 뜻입니다. 로켓이 빙글빙글 돌아도 방향을 맞출 필요가 없어서 로켓 쪽에 씁니다.",
   "케이블을 따로 살 필요가 없습니다. 안테나에 달린 플러그를 E22의 IPEX 단자에 바로 꽂습니다.",
   "플러그를 단자 바로 위에 똑바로 맞추고 손톱으로 눌러 딸깍 소리가 나게 끼웁니다. 뺄 때도 비틀지 말고 똑바로 위로 뺍니다. 여러 번 꽂고 빼면 헐거워집니다.",
   "꽂은 뒤 캡톤 테이프를 덮고, 선을 기판에 한 번 더 고정합니다. 진동에 빠지는 것을 막습니다.",
   "선은 동체 구멍을 지나 포드로 갑니다. 구멍 가장자리에 고무링을 끼우고 급하게 꺾지 않습니다.",
   "막대는 포드 안에서 기체 축과 나란히 세우고, 탄소섬유 외피와 금속에서 되도록 띄웁니다.",
   "모듈 출력은 8 dBm으로 설정합니다. 안테나 2 dBi를 더하면 팀 기준인 10 dBm이 됩니다. 3 dBi 막대형을 쓰면 출력을 7 dBm으로 낮춥니다.",
   "막대의 위아래 끝 방향으로는 신호가 약합니다. 지상국은 발사대에서 옆으로 떨어진 곳에 둡니다."
  ],
  "nodoc": "제조사 데이터시트를 찾지 못했습니다. 상품 화면의 규격을 봅니다."
 },
 "s4b": {
  "group": "기판과 선을 잇는 커넥터 (JST XH, 2.5 mm)",
  "name": "S4B-XH-A 기판용 4핀",
  "what": "기판에 납땜하는 4핀 소켓입니다. 엄빌리컬과 GPS 선을 꽂습니다.",
  "use": "전원층 J3, GPS층 J2",
  "qty": "2개",
  "price": "약 180원",
  "stock": "63,395개 (5개부터)",
  "where": "디바이스마트",
  "url": "https://www.devicemart.co.kr/goods/view?no=10916105",
  "doc": "https://www.jst.com/wp-content/uploads/2021/01/eXH-new.pdf",
  "ok": 1,
  "check": "3 A, 250 V. 링크 화면 아래쪽 LCSC 항목에서 S4B-XH-A(LF)(SN)를 고릅니다. 맨 위 상품은 500개부터입니다.",
  "solder": "hand",
  "alt": [
   "LCSC",
   "https://www.lcsc.com/product-detail/C157925.html"
  ]
 },
 "s3b": {
  "group": "기판과 선을 잇는 커넥터 (JST XH, 2.5 mm)",
  "name": "S3B-XH-A 기판용 3핀",
  "what": "기판에 납땜하는 3핀 소켓입니다. LED 선을 꽂습니다.",
  "use": "GPS층 J3",
  "qty": "1개",
  "price": "약 190원",
  "stock": "49,340개 (10개부터)",
  "where": "디바이스마트",
  "url": "https://www.devicemart.co.kr/goods/view?no=10916104",
  "doc": "https://www.jst.com/wp-content/uploads/2021/01/eXH-new.pdf",
  "ok": 1,
  "check": "3 A, 250 V. 링크 화면 아래쪽 LCSC 항목에서 S3B-XH-A(LF)(SN)를 고릅니다. 맨 위 상품은 품절입니다.",
  "solder": "hand",
  "alt": [
   "LCSC",
   "https://www.lcsc.com/product-detail/C157928.html"
  ]
 },
 "xhp4": {
  "group": "기판과 선을 잇는 커넥터 (JST XH, 2.5 mm)",
  "name": "XHP-4 선 쪽 4핀 플러그",
  "what": "4핀 소켓에 꽂는 선 쪽 플라스틱 플러그입니다.",
  "use": "엄빌리컬 선, GPS 선",
  "qty": "2개",
  "price": "80원",
  "stock": "구매 가능 (10개부터, 약 1주)",
  "where": "디바이스마트",
  "url": "https://www.devicemart.co.kr/goods/view?no=10916095",
  "doc": "https://www.jst.com/wp-content/uploads/2021/01/eXH-new.pdf",
  "ok": 1,
  "check": "S4B-XH-A와 짝입니다.",
  "solder": "plug"
 },
 "xhp3": {
  "group": "기판과 선을 잇는 커넥터 (JST XH, 2.5 mm)",
  "name": "XHP-3 선 쪽 3핀 플러그",
  "what": "3핀 소켓에 꽂는 선 쪽 플라스틱 플러그입니다.",
  "use": "LED 선",
  "qty": "1개",
  "price": "60원",
  "stock": "구매 가능 (10개부터, 약 1주)",
  "where": "디바이스마트",
  "url": "https://www.devicemart.co.kr/goods/view?no=10916094",
  "doc": "https://www.jst.com/wp-content/uploads/2021/01/eXH-new.pdf",
  "ok": 1,
  "check": "S3B-XH-A와 짝입니다.",
  "solder": "plug"
 },
 "sxh": {
  "group": "기판과 선을 잇는 커넥터 (JST XH, 2.5 mm)",
  "name": "SXH-001T-P0.6 압착 단자",
  "what": "전선 끝에 눌러 붙여 플러그 안에 끼우는 금속 단자입니다.",
  "use": "선 끝마다 하나",
  "qty": "11개",
  "price": "30원",
  "stock": "구매 가능 (100개부터, 약 1주)",
  "where": "디바이스마트",
  "url": "https://www.devicemart.co.kr/goods/search?keyword_log_flag=Y&search_text=SXH-001T-P0.6",
  "doc": "https://www.jst.com/wp-content/uploads/2021/01/eXH-new.pdf",
  "ok": 1,
  "check": "전선 AWG 22~28. 전용 압착기가 필요하고, 없으면 압착된 XH 케이블을 삽니다.",
  "solder": "plug"
 },
 "wire": {
  "group": "기판과 선을 잇는 커넥터 (JST XH, 2.5 mm)",
  "name": "24AWG 실리콘 전선 6색",
  "what": "기판에서 포드까지 가는 전선입니다.",
  "use": "포드 배선",
  "qty": "1세트",
  "price": "24,000원",
  "stock": "구매 가능 (1~2일)",
  "where": "디바이스마트",
  "url": "https://www.devicemart.co.kr/goods/view?no=12375538",
  "doc": "",
  "ok": 1,
  "check": "XH 단자의 AWG 22~28 범위 안입니다. 동아리에 있으면 살 필요가 없습니다.",
  "solder": "hand"
 }
};
