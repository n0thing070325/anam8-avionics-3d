# ANAM8 에비오닉스와 지상국 3D 뷰어

> 설계과와 이야기하려고 만든 **개념도**입니다. 대략 이런 느낌으로만 봐 주세요. 치수, 위치, 부품은 바뀔 수 있습니다.

ANAM8 에비오닉스 스택을 브라우저에서 돌려 보는 페이지입니다. 층별 부품, 커넥터, 배터리, 전원 경로와 아직 정하지 않은 항목을 함께 보여 줍니다.

## 여는 법

웹: https://n0thing070325.github.io/anam8-avionics-3d/ (로그인 필요 없음)

위쪽 버튼으로 **에비오닉스**, **지상국과 통신**, **발사 과정** 화면을 오갑니다. 지상국 화면에는 조립 순서, 지향 안테나와 선, 케이스 치수와 STL, 통신 규칙, 발사까지의 계획이 있습니다.

**[부품과 구매처 바로 가기](#부품과-구매처)**

인터넷 없이 보려면 이 저장소를 내려받아 `index.html`을 더블클릭하면 됩니다. 설치할 것은 없습니다.

## 부품과 구매처

3D 화면에서 부품, 기둥, 구멍, 시험 단자를 누르면 같은 내용이 바로 나옵니다. 더 궁금한 것은 [Claude 질문창이 있는 화면](https://claude.ai/artifact/EBRNK16MJEHQSofRDQHVvc) 에서 물어볼 수 있습니다(Claude 로그인 필요).

<!-- 부품표 시작 -->

부품 이름을 누르면 구매 페이지가 열립니다. 가격과 재고는 2026-12-31에 확인했고 부가세 별도입니다. 주문 전에 다시 확인하세요.

- **🏭 JLCPCB**: EasyEDA로 기판을 주문할 때 JLCPCB에서 납땜돼 오게 할 예정입니다. 조립을 못 맡기게 되면 링크에서 사서 직접 납땜합니다.
- **🔧 직접 납땜**, **🔌 꽂음**, **🔩 나사 조립**: 우리가 사서 조립합니다.
- **⚠️**: 사기 전이나 받은 뒤에 더 확인할 것이 있습니다.


### 층을 잇는 기둥과 나사

| 부품 (구매 링크) | 무엇인가 | 조립 | 필요 | 가격 | 재고 | 확인할 것 | 데이터시트 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [황동 기둥 M3 × 17 mm (20개 묶음)](https://ko.aliexpress.com/item/1005005462128073.html) | 층과 층 사이를 잡아 주는 금속 기둥입니다. 한쪽은 수나사, 한쪽은 암나사라 층마다 이어서 돌려 끼웁니다. (층 사이마다 4개) | 🔩 나사 조립 | 8개 (한 묶음이면 됩니다) | 4,580원 (20개) | 29,985묶음, 1월 5\~11일 도착 | ⚠️ 고를 때 M3 (Thread 6mm), 17mm를 고릅니다. 몸체 17 mm가 층간 간격입니다. 소켓에 꽂은 Pico와 센서의 키(약 15.6 mm)가 들어가는 길이입니다. 황동인지 받은 뒤 자석으로 확인합니다. 자석에 붙으면 쓰지 않습니다. 금속이라 합선될 수 있어 구멍 중심에서 4.5 mm 안에는 구리를 두지 않습니다. | - |
| [황동 기둥 M3 × 30 mm (10개 묶음)](https://ko.aliexpress.com/item/1005005462128073.html) | 전원층과 배터리 받침판 사이를 잡아 주는 긴 금속 기둥입니다. (배터리 칸) | 🔩 나사 조립 | 4개 | 4,340원 (10개) | 29,851묶음, 1월 5\~11일 도착 | ⚠️ 고를 때 M3 (Thread 6mm), 30mm를 고릅니다. 지금 3D의 배터리 칸 높이에 맞춘 길이입니다. 모터 점화층이 이 사이에 들어오면 길이가 바뀝니다. | - |
| [스테인리스 나일론 너트 M3](https://www.devicemart.co.kr/goods/view?no=10893683) | 맨 위 기판 위에서 기둥의 수나사를 잠급니다. 안쪽 나일론이 진동에 풀리는 것을 막습니다. (센서층 윗면) | 🔩 나사 조립 | 4개 | 30원 | 구매 가능 (5개부터, 약 3일) | 기둥 수나사가 기판 위로 약 4.4 mm 나와서 너트(약 4 mm)가 물립니다. 와셔를 끼우면 모자랍니다. | - |
| [스테인리스 렌치볼트 M3 × 8 mm](https://www.devicemart.co.kr/goods/view?no=10912489) | 배터리 받침판 아래에서 긴 기둥을 잠급니다. (배터리 받침판 아랫면) | 🔩 나사 조립 | 4개 | 40원 | 구매 가능 (5개부터, 약 3일) | 받침판을 2 mm로 보면 암나사에 6 mm 들어갑니다. 풀리지 않게 나사 고정제를 조금 바릅니다. | - |

### 층간 커넥터

| 부품 (구매 링크) | 무엇인가 | 조립 | 필요 | 가격 | 재고 | 확인할 것 | 데이터시트 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [적층 헤더 2×20, 핀 12.2 mm (5개 묶음)](https://ko.aliexpress.com/item/33047632765.html) | 층끼리 전기와 신호를 주고받는 40핀 커넥터입니다. 위로 긴 핀, 아래로 소켓이 나와 층층이 꽂힙니다. (모든 층) | 🔧 직접 납땜 | 층마다 1개 (3개, 예비 2개) | 5,970원 (5개) | 6,953묶음, 1월 5\~11일 도착 | ⚠️ 고를 때 "12.2mm Long Pin"을 고릅니다. 도면 치수는 소켓 11 mm(8.5+2.5), 핀 12.2 mm입니다. 층간 17 mm에서 핀이 약 4.6 mm 물립니다. 받으면 두 개를 꽂아 물리는 깊이와 헐거움을 먼저 봅니다. 핀이 짧은 일반 적층 헤더(핀 10\~11 mm)는 이 간격에서 제대로 물리지 않습니다. | - |

### 제어층

| 부품 (구매 링크) | 무엇인가 | 조립 | 필요 | 가격 | 재고 | 확인할 것 | 데이터시트 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Raspberry Pi Pico 2](https://www.devicemart.co.kr/goods/view?no=15540884) | 센서를 읽고 기록하고 무선으로 보내는, 로켓의 두뇌가 되는 컴퓨터 보드입니다. (제어층 U1) | 🔌 꽂음 | 1개 | 6,800원 (할인가) | 구매 가능 (1\~2일) | 헤더가 없는 기본형을 삽니다. 수 핀헤더 20핀 두 줄을 Pico에 납땜하고, 기판에는 소켓을 납땜해 꽂습니다. 전원 입력은 5.5 V까지입니다. | [열기](https://datasheets.raspberrypi.com/pico/pico-2-datasheet.pdf) |
| [EBYTE E22-900M22S](https://www.tindie.com/products/ebyteiot/e22-900m22s-sx1262-900mhz-new-lora-module/)<br>[제조사 화면](https://www.cdebyte.com/products/E22-900M22S) | 로켓 상태를 지상국으로 보내는 LoRa 무선 모듈입니다. (제어층 U2) | 🏭 JLCPCB | 1개 | 약 $7.9 | JLCPCB 재고 887개. 직접 구매하는 곳의 재고는 확인하지 못했습니다 | 국내 판매처를 찾지 못했습니다. 이름이 비슷한 M30S, M33S는 다른 제품입니다. | [열기](https://www.cdebyte.com/pdf-down.aspx?id=1822) |
| [TF-020 microSD 소켓](https://www.lcsc.com/product-detail/C961681.html)<br>[디바이스마트 검색](https://www.devicemart.co.kr/goods/search?keyword_log_flag=Y&search_text=TF-020) | 비행 기록을 남기는 microSD 카드를 꽂는 자리입니다. (제어층 J2) | 🏭 JLCPCB | 1개 | 470원 (디바이스마트 기준) | JLCPCB 재고 530개, 디바이스마트 530개 | 재고가 적은 편이라 주문 직전에 다시 봅니다. 5개부터 살 수 있습니다. | [열기](https://datasheet.lcsc.com/datasheet/pdf/3ca602b61d21fc7aae9196e6734cf2a8.pdf?productCode=C961681) |
| [100 µF 16 V 전해 커패시터 (RVT16V100M5X5)](https://www.lcsc.com/product-detail/C51953428.html)<br>[디바이스마트 검색](https://www.devicemart.co.kr/goods/search?keyword_log_flag=Y&search_text=RVT16V100M5X5) | 무선 송신 순간에 전압이 떨어지지 않게 전기를 잠깐 모아 두는 부품입니다. (제어층 C5) | 🏭 JLCPCB | 1개 | 100원 (디바이스마트 기준) | JLCPCB 재고 74,747개, 디바이스마트 74,740개 | 16 V까지 견딥니다. 우리 전압은 3.3 V입니다. 10개부터 살 수 있습니다. | [열기](https://datasheet.lcsc.com/datasheet/pdf/31f473d644796efe76adcd9c62d783d1.pdf?productCode=C51953428) |
| [B5819W 쇼트키 다이오드](https://www.lcsc.com/product-detail/C8598.html)<br>[디바이스마트 검색](https://www.devicemart.co.kr/goods/search?keyword_log_flag=Y&search_text=B5819W%20SL) | USB를 꽂았을 때 전기가 배터리 쪽으로 거꾸로 흐르지 않게 막는 부품입니다. (제어층 D1) | 🏭 JLCPCB | 1개 | 70\~80원 (디바이스마트 기준) | JLCPCB 재고 1,321,432개, 디바이스마트 784,560개 | 20개부터 살 수 있습니다. | [열기](https://datasheet.lcsc.com/datasheet/pdf/4ac2c059be7c462694ab0715ce987a85.pdf?productCode=C8598) |
| [100 nF 커패시터 0805 (CL21B104KBCNNNC)](https://www.lcsc.com/product-detail/C1711.html)<br>[디바이스마트 검색](https://www.devicemart.co.kr/goods/search?keyword_log_flag=Y&search_text=CL21B104KBCNNNC) | 칩 바로 옆에서 전원의 잡음을 줄이는 부품입니다. (제어층 C1, C2, C6) | 🏭 JLCPCB | 3개 | 30\~160원 (디바이스마트 기준) | JLCPCB 재고 524,032개, 디바이스마트 18,820개 | 50 V, X7R. | [열기](https://datasheet.lcsc.com/datasheet/pdf/02336ea48ea44ca18c72517dd3cb7b47.pdf?productCode=C1711) |
| [10 µF 커패시터 0805 (0805X5R106K160NT)](https://www.lcsc.com/product-detail/C48579580.html)<br>[디바이스마트 검색](https://www.devicemart.co.kr/goods/search?keyword_log_flag=Y&search_text=0805X5R106K160NT) | 칩에 들어가는 전원을 안정시키는 부품입니다. (제어층 C3, C4) | 🏭 JLCPCB | 2개 | 170원 (디바이스마트 기준) | JLCPCB 재고 2,650개, 디바이스마트 2,600개 | 16 V, X5R. 10개부터 살 수 있습니다. | [열기](https://datasheet.lcsc.com/datasheet/pdf/a69b3b772561a9c370fc9515b9f5c34f.pdf?productCode=C48579580) |
| [100 kΩ 저항 0805 (0805W8F1003T5E)](https://www.lcsc.com/product-detail/C149504.html)<br>[디바이스마트 검색](https://www.devicemart.co.kr/goods/search?keyword_log_flag=Y&search_text=0805W8F1003T5E) | 배터리 전압을 반으로 나눠서 Pico가 잴 수 있게 하는 부품입니다. (제어층 R1, R2) | 🏭 JLCPCB | 2개 | 10\~20원 (디바이스마트 기준) | JLCPCB 재고 3,131,461개, 디바이스마트 1,271,700개 | 오차 1%. 100개부터 살 수 있습니다. | [열기](https://datasheet.lcsc.com/datasheet/pdf/0a975aaa49b7c97f38a963127be4a823.pdf?productCode=C149504) |
| [10 kΩ 저항 0805 (0805W8F1002T5E)](https://www.lcsc.com/product-detail/C17414.html)<br>[디바이스마트 검색](https://www.devicemart.co.kr/goods/search?keyword_log_flag=Y&search_text=0805W8F1002T5E) | SD카드 선택 신호가 떠 있지 않게 잡아 주는 풀업 저항입니다. (제어층 R3) | 🏭 JLCPCB | 1개 | 10\~20원 (디바이스마트 기준) | JLCPCB 재고 33,850,855개, 디바이스마트 22,501,600개 | 오차 1%. | [열기](https://datasheet.lcsc.com/datasheet/pdf/0a975aaa49b7c97f38a963127be4a823.pdf?productCode=C17414) |

### 센서층

| 부품 (구매 링크) | 무엇인가 | 조립 | 필요 | 가격 | 재고 | 확인할 것 | 데이터시트 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Adafruit BMP388 모듈](https://www.devicemart.co.kr/goods/view?no=15258310)<br>[Adafruit](https://www.adafruit.com/product/3966) | 기압을 재서 고도를 알아내는 센서입니다. (센서층 U1) | 🔌 꽂음 | 1개 | 구매함 (11,350원) | 이미 샀습니다 | I2C 주소 0x77. 수 핀헤더를 모듈에 납땜하고, 기판의 소켓에 꽂습니다. 헤더와 소켓은 동아리방 것을 씁니다. 비행 전에는 모듈을 기판에 끈이나 캡톤 테이프로 한 번 더 고정합니다. 소켓만으로는 진동에 빠질 수 있습니다. | [열기](https://www.bosch-sensortec.com/media/boschsensortec/downloads/datasheets/bst-bmp388-ds001.pdf) |
| [Adafruit BNO055 모듈 (4646)](https://www.adafruit.com/product/4646) | 로켓이 어느 쪽으로 기울었는지 재는 센서입니다. (센서층 U2) | 🔌 꽂음 | 1개 | 구매함 (37,100원) | 이미 샀습니다 | ⚠️ I2C 주소 0x28. 산 제품은 4646입니다. 핀 순서와 크기를 실물로 재고 센서층을 그립니다. 자기 센서가 들어 있어 강철이나 자석을 가까이 두지 않습니다. 수 핀헤더를 모듈에 납땜하고, 기판의 소켓에 꽂습니다. 헤더와 소켓은 동아리방 것을 씁니다. 비행 전에는 모듈을 기판에 끈이나 캡톤 테이프로 한 번 더 고정합니다. 소켓만으로는 진동에 빠질 수 있습니다. | [열기](https://www.bosch-sensortec.com/media/boschsensortec/downloads/datasheets/bst-bno055-ds000.pdf) |

### 전원층

| 부품 (구매 링크) | 무엇인가 | 조립 | 필요 | 가격 | 재고 | 확인할 것 | 데이터시트 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [OMRON SS-5GL](https://www.devicemart.co.kr/goods/view?no=12719431)<br>[엘레파츠](https://www.eleparts.co.kr/goods/search?search_text=SS-5GL) | 핀을 뽑으면 전원이 켜지는 작은 레버 스위치입니다. (전원층 SW1) | 🔧 직접 납땜 | 1개 | 980원 | 구매 가능 (약 1주) | 직류 30 V에서 4 A까지. 우리는 약 0.5 A입니다. 누르는 힘은 데이터시트 0.49 N, 판매 페이지 1.47 N으로 달라 받아서 확인합니다. 핀(지름 3 mm)은 따로 구합니다. | [열기](https://omronfs.omron.com/en_US/ecb/products/pdf/en-ss.pdf) |
| [Pololu S9V11F3S5](https://www.devicemart.co.kr/goods/view?no=15855388)<br>[Pololu](https://www.pololu.com/product/2872) | 배터리 전압을 3.3 V로 바꾸는 모듈입니다. (전원층 U1) | 🔧 직접 납땜 | 1개 | 12,800원 | 구매 가능 (해외, 약 1주) | 입력 2\~16 V. 이름 끝에 C3이나 CMA가 붙은 것은 다른 제품입니다. | [열기](https://www.pololu.com/product/2872) |
| [Pololu U3V16F5](https://www.devicemart.co.kr/goods/view?no=14888158)<br>[Pololu](https://www.pololu.com/product/4941) | 배터리 전압을 5 V로 올리는 모듈입니다. GPS와 LED가 씁니다. (전원층 U3) | 🔧 직접 납땜 | 1개 | 11,200원 | 구매 가능 (해외, 약 1주) | GPS와 LED 전류를 합쳐도 되는지는 전원층 회로를 설계할 때 계산합니다. | [열기](https://www.pololu.com/product/4941) |
| [Amass XT30PW-M](https://www.devicemart.co.kr/goods/view?no=15706702) | 배터리를 꽂는 기판용 노란 커넥터입니다. (전원층 J2) | 🔧 직접 납땜 | 1개 | 690원 | 구매 가능 (1\~2일) | 우리 전류는 약 0.5 A라 여유가 큽니다. | [열기](https://datasheet.lcsc.com/datasheet/pdf/f40c503d729038bd14858056d73ccb74.pdf?productCode=C431092) |
| [Amass XT30U 암수 세트](https://www.devicemart.co.kr/goods/view?no=1153502) | 배터리 선에 다는 짝 커넥터입니다. 암 커넥터를 씁니다. (배터리 선) | 🔧 직접 납땜 | 1세트 | 1,000원 | 구매 가능 (1\~2일) | 15 A, 전선 AWG 16\~20. | - |
| [1S 3.7 V 1000 mAh KC인증 (TW102050)](https://www.devicemart.co.kr/goods/view?no=15282246) | 로켓 전체에 전기를 주는 리튬폴리머 배터리입니다. (스택 맨 아래 칸) | 🔌 꽂음 | 1개 | 4,000원 (할인가) | 구매 가능 (1\~2일) | ⚠️ 20 × 50 × 10 mm. 커넥터가 Molex 1.25 mm라 XT30으로 바꿔야 합니다. 연속 방전 전류와 보호회로는 판매처에 물어봅니다. | - |
| [SS34 쇼트키 다이오드 (3 A, 40 V)](https://www.lcsc.com/product-detail/C8678.html) | 배터리와 지상 5 V 중 높은 쪽만 흐르게 하는 부품입니다. 두 개를 씁니다. (전원층 D2, D3) | 🔧 직접 납땜 | 2개 | 약 50원 | JLCPCB 재고 3,351,411개 | 전기가 한쪽으로만 흐르므로 지상 5 V가 배터리로 거꾸로 들어가지 않습니다. 약 0.3\~0.5 V가 깎이지만 3.3 V 컨버터가 2 V까지 받아 문제없습니다. | - |
| [1812L200/24 자동 복구 퓨즈 (2 A)](https://www.lcsc.com/product-detail/C18198341.html) | 합선되면 스스로 전류를 막고, 식으면 다시 이어지는 퓨즈입니다. (전원층 F1) | 🔧 직접 납땜 | 1개 | 약 100원 | JLCPCB 재고 58,618개 | 2 A까지 흘리고 4 A에서 끊깁니다. 우리가 쓰는 전류는 1 A 아래입니다. 뜨거우면 더 일찍 끊기니 컨버터에서 떨어뜨립니다. | [열기](https://datasheet.lcsc.com/datasheet/pdf/44ce8964f8f783ebfae782cd4cec4211.pdf?productCode=C18198341) |
| [MLT-8530 부저 (높이 3.3 mm)](https://www.lcsc.com/product-detail/C94599.html) | 착륙한 로켓을 소리로 찾고, 켜졌는지 귀로 확인하는 부저입니다. (전원층 BZ1) | 🔧 직접 납땜 | 1개 | 약 300원 | JLCPCB 재고 84,055개 | 2.7 kHz에서 약 80 dB입니다. 약 95 mA가 필요해 Pico 핀에 바로 잇지 않고 트랜지스터로 켭니다. 안에 자석이 있어 방향 센서와 가장 먼 전원층에 둡니다. | - |
| [SS8050 트랜지스터](https://www.lcsc.com/product-detail/C2150.html) | Pico의 약한 신호로 부저를 켜고 끄는 스위치입니다. (전원층 Q1) | 🔧 직접 납땜 | 1개 | 약 20원 | JLCPCB 재고 2,779,723개 | 베이스에 1 kΩ 저항을 넣습니다. 부저 양 끝에는 B5819W 다이오드(D4)를 거꾸로 달아 꺼질 때 튀는 전압을 막습니다. | - |

### 동체 바깥 (LED, 엄빌리컬, GPS, 안테나)

| 부품 (구매 링크) | 무엇인가 | 조립 | 필요 | 가격 | 재고 | 확인할 것 | 데이터시트 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [WS2812B 8개 막대 모듈 (SZH-LD085)](https://www.devicemart.co.kr/goods/view?no=1326929) | 로켓 상태를 색으로 보여 주는 LED 막대입니다. (LED 포드) | 🔧 직접 납땜 | 1개 | 900원 | 구매 가능 (2\~3일) | 길이 57 mm, 4\~7 V. LED 데이터시트는 3.5\~5.3 V라서 5 V를 넣으면 둘 다 맞습니다. 색 순서가 제각각일 수 있으니 받으면 먼저 켜 봅니다. | [열기](https://cdn-shop.adafruit.com/datasheets/WS2812B.pdf) |
| [74AHCT1G125 (SN74AHCT1G125DBVR)](https://www.lcsc.com/product-detail/C7484.html)<br>[디바이스마트 검색](https://www.devicemart.co.kr/goods/search?keyword_log_flag=Y&search_text=SN74AHCT1G125DBVR) | Pico의 3.3 V 신호를 LED가 알아듣는 5 V로 키우는 칩입니다. (센서층 U3) | 🏭 JLCPCB | 1개 | 220\~270원 (디바이스마트 기준) | JLCPCB 재고 8,508개, 디바이스마트 44,121개 | 4.5\~5.5 V. 이 크기는 손으로 납땜하기 어려워 조립을 맡깁니다. | [열기](https://www.ti.com/lit/ds/symlink/sn74ahct1g125.pdf) |
| [Adafruit 5413 자석 커넥터 5접점, 암수 한 쌍](https://www.adafruit.com/product/5413)<br>[디바이스마트](https://www.devicemart.co.kr/goods/view?no=15777669) | 발사대와 로켓을 잇고, 로켓이 올라가면 저절로 떨어지는 커넥터입니다. (엄빌리컬 포드) | 🔧 직접 납땜 | 1쌍 | $6.95 (디바이스마트 12,700원) | Adafruit 재고 있음. DigiKey 한국은 품절 (2027-02-08 입고 예정) | ⚠️ 간격 2.54 mm, 약 20.1 × 4.2 mm. 전류 규격과 떨어지는 힘은 찾지 못했습니다. 0.5 A를 흘려 발열과 떨어지는 힘을 재고 확정합니다. 자석이라 방향 센서에 영향이 있는지도 함께 봅니다. | [열기](https://www.adafruit.com/product/5413) |
| [Beitian BE-220](https://ko.aliexpress.com/item/1005005209505077.html)<br>[디바이스마트 25,000원 (1~2일)](https://www.devicemart.co.kr/goods/view?no=15139405) | 로켓의 위치를 알려 주는 GPS 모듈입니다. (GPS 포드) | 🔧 직접 납땜 | 1개 | 15,400원, 배송 4,326원 | 492개, 1월 5\~11일 도착 | 고를 때 BE-220을 고릅니다. 첫 화면은 BE-252i입니다. 크기 22 × 20 × 6 mm. 3.6\~5.5 V라 5 V를 넣어도 됩니다. | - |
| [HELTEC LoRa 안테나 2 dBi (868~915 MHz, IPEX-1)](https://www.devicemart.co.kr/goods/view?no=14898702)<br>[3 dBi 막대형 (4,500원, 국내 2~3일)](https://www.devicemart.co.kr/goods/view?no=14898693) | 로켓 상태를 지상국으로 보내는 비지향성 안테나입니다. 길이 45 mm 막대에 10 cm 동축선과 IPEX-1 플러그가 이미 달려 있습니다. (LoRa 포드) | 🔌 꽂음 | 1개 | 3,500원 | 구매 가능 (해외, 약 1주, 반품 불가) | ⚠️ 50 Ω, 세로 편파, 1.13 mm 동축선 10 cm. 팀 무선 계획서의 2 dBi, 케이블 15 cm 이내 조건과 맞습니다. 다만 규격은 915 MHz까지이고 우리는 922.1 MHz를 쓰니 거리 시험으로 확인합니다. E22 설명서에는 IPEX라고만 적혀 있어, 받으면 딸깍 끼워지는지부터 봅니다. | - |

### 기판과 선을 잇는 커넥터 (JST XH, 2.5 mm)

| 부품 (구매 링크) | 무엇인가 | 조립 | 필요 | 가격 | 재고 | 확인할 것 | 데이터시트 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [XH2.54 4핀 세트: 압착된 선 30 cm + 기판용 직각 소켓 (10세트)](https://ko.aliexpress.com/item/4000120545240.html)<br>[엘레파츠 (소켓만)](https://www.eleparts.co.kr/goods/search?search_text=S4B-XH-A) | 기판에 납땜하는 4핀 소켓과, 거기에 꽂는 플러그가 이미 달린 선이 한 세트입니다. 압착기가 필요 없습니다. (전원층 J3, 센서층 J2) | 🔧 직접 납땜 | 2세트 | 1,758원 (10세트), 배송 2,225원 | 9,804개, 1월 5\~11일 도착 | ⚠️ 고를 때 4P를 고릅니다(화면에 "4페이지"로 나옵니다). 두 종류를 함께 담습니다. 선은 26AWG입니다. JST 정품이 아닌 호환품이라, 받으면 소켓이 기판 구멍에 맞는지와 1번 핀 위치를 먼저 봅니다. 선 색은 판매자 마음대로라 색이 아니라 핀 번호로 맞춥니다. | [열기](https://www.jst.com/wp-content/uploads/2021/01/eXH-new.pdf) |
| [XH2.54 3핀 세트: 압착된 선 30 cm + 기판용 직각 소켓 (10세트)](https://ko.aliexpress.com/item/4000120545240.html)<br>[엘레파츠 (소켓만)](https://www.eleparts.co.kr/goods/search?search_text=S3B-XH-A) | 기판에 납땜하는 3핀 소켓과, 거기에 꽂는 플러그가 이미 달린 선이 한 세트입니다. 압착기가 필요 없습니다. (센서층 J3) | 🔧 직접 납땜 | 1세트 | 1,387원 (10세트) | 9,506개, 1월 5\~11일 도착 | ⚠️ 고를 때 3P를 고릅니다(화면에 "3P 인증"로 나옵니다). 두 종류를 함께 담습니다. 선은 26AWG입니다. JST 정품이 아닌 호환품이라, 받으면 소켓이 기판 구멍에 맞는지와 1번 핀 위치를 먼저 봅니다. 선 색은 판매자 마음대로라 색이 아니라 핀 번호로 맞춥니다. | [열기](https://www.jst.com/wp-content/uploads/2021/01/eXH-new.pdf) |
| [24AWG 실리콘 전선 6색, 1.5 m씩](https://ko.aliexpress.com/item/1005012505175114.html)<br>[디바이스마트 24,000원 (1~2일)](https://www.devicemart.co.kr/goods/view?no=12375538) | 기판에서 포드까지 가는 전선입니다. (포드 배선) | 🔧 직접 납땜 | 1세트 | 4,620원 | 97세트, 1월 5\~11일 도착 | 고를 때 24 AWG를 고릅니다. 첫 화면은 30 AWG입니다. XH 단자의 AWG 22\~28 범위 안입니다. | - |

<!-- 부품표 끝 -->

퓨즈, 전원 선택 회로, 전원층 커패시터, 부저는 회로를 설계하면서 정합니다.

## 지상국 부품

<!-- 지상국표 시작 -->

가격과 재고는 2026-12-31에 확인했습니다. 주문 전에 다시 확인하세요.

| 부품 (구매 링크) | 무엇인가 | 조립 | 필요 | 가격 | 재고 | 확인할 것 |
| --- | --- | --- | --- | --- | --- | --- |
| 지상국 기판 (캐리어 PCB) | ESP32 보드와 LoRa 모듈을 한 장에 얹는 받침 기판입니다. 58.85 × 87.6 mm, 2층, 두께 1.6 mm입니다. | 🏭 JLCPCB | 1장 (예비 포함 5장 주문) | 주문 완료 | 도착했습니다 | 주문한 거버 파일을 그대로 읽어 3D로 그렸습니다. 나사 구멍은 지름 2.03 mm이고 중심이 기판 끝에서 약 2 mm 안쪽입니다. M3로 넓히면 가장자리가 0.3 mm만 남으니 넓히지 말고 M2 나사를 씁니다. |
| [EBYTE E22-900M22S](https://www.tindie.com/products/ebyteiot/e22-900m22s-sx1262-900mhz-new-lora-module/) | 로켓 상태를 지상국으로 보내는 LoRa 무선 모듈입니다. | 🏭 JLCPCB | 기판에 붙어 옴 | 약 $7.9 | 조립 주문한 기판에 납땜돼 옵니다. JLCPCB 재고 887개. 직접 구매하는 곳의 재고는 확인하지 못했습니다 | 국내 판매처를 찾지 못했습니다. 이름이 비슷한 M30S, M33S는 다른 제품입니다. |
| [ESP32-S3 N16R8 개발 보드](https://www.devicemart.co.kr/goods/view?no=15028273) | 지상국의 두뇌입니다. LoRa 모듈이 받은 데이터를 검사해서 USB로 노트북에 넘깁니다. 기판에 납땜하지 않고 소켓에 꽂습니다. | 🔌 꽂음 | 1개, 송수신 시험까지 하려면 2개 | 구매함 (2개 35,916원) | 이미 샀습니다 | ⚠️ 설계는 VEEKET 보드(폭 28 mm, 핀 줄 간격 25.4 mm)에 맞췄고, 정품 DevKitC-1(22.86 mm)도 꽂힙니다. 다른 회사 보드를 사면 핀 줄 간격이 둘 중 하나인지 먼저 확인하세요. |
| [2.54 mm 1열 암헤더 22핀 두 줄](https://www.devicemart.co.kr/goods/search?search_text=2.54mm+1x40+female) | ESP32 보드를 꽂는 소켓입니다. 40핀짜리를 사서 22핀으로 잘라 써도 됩니다. | 🔧 직접 납땜 | 기판 한 장에 2줄 | 사지 않음 | 동아리방 것을 씁니다 | 높이 8.5 mm를 기준으로 케이스 높이를 잡았습니다. |
| [100 nF 커패시터 0805 (CL21B104KBCNNNC)](https://www.lcsc.com/product-detail/C1711.html) | 칩 바로 옆에서 전원의 잡음을 줄이는 부품입니다. | 🏭 JLCPCB | 기판에 붙어 옴 | 30\~160원 (디바이스마트 기준) | JLCPCB 재고 524,032개, 디바이스마트 18,820개 | 50 V, X7R. |
| [10 µF 커패시터 0805 (0805X5R106K160NT)](https://www.lcsc.com/product-detail/C48579580.html) | 칩에 들어가는 전원을 안정시키는 부품입니다. | 🏭 JLCPCB | 기판에 붙어 옴 | 170원 (디바이스마트 기준) | JLCPCB 재고 2,650개, 디바이스마트 2,600개 | 16 V, X5R. 10개부터 살 수 있습니다. |
| [100 µF 16 V 전해 커패시터 (RVT16V100M5X5)](https://www.lcsc.com/product-detail/C51953428.html) | 무선 송신 순간에 전압이 떨어지지 않게 전기를 잠깐 모아 두는 부품입니다. | 🏭 JLCPCB | 기판에 붙어 옴 | 100원 (디바이스마트 기준) | JLCPCB 재고 74,747개, 디바이스마트 74,740개 | 16 V까지 견딥니다. 우리 전압은 3.3 V입니다. 10개부터 살 수 있습니다. |
| [100 Ω 저항 0805 (R1, R2)](https://www.lcsc.com/product-detail/C17408.html) | LED에 흐르는 전류를 약 13 mA로 제한합니다. | 🏭 JLCPCB | 기판에 붙어 옴 | JLCPCB 조립비에 포함 | 흔한 부품 | (3.3 V − 2.0 V) ÷ 100 Ω = 13 mA로 계산했습니다. |
| [빨간 LED 0805 (LED1 RX, LED2 TX)](https://www.lcsc.com/product-detail/C2295.html) | 받는 중인지, 이상이 있는지 노트북 없이도 알게 해 줍니다. | 🏭 JLCPCB | 기판에 붙어 옴 | JLCPCB 조립비에 포함 | 흔한 부품 | ⚠️ 주문할 때 LED 방향을 확인하지 못했습니다. 안 켜지면 방향이 반대일 수 있습니다. 통신에는 영향이 없습니다. |
| [야기 지향 안테나 8 dBi (868/915 MHz)](https://ko.aliexpress.com/item/1005010114890790.html) | 로켓 쪽으로 들고 겨누는 막대 모양 안테나입니다. 앞쪽에서 오는 신호를 모아 받습니다. 먼저 보던 판 안테나(113,300원)를 대신합니다. | 🔌 꽂음 | 1개 | 15,650원 (무료 배송) | 79개, 1월 5\~11일 도착 | ⚠️ 고를 때 "yagi Antenna"를 고릅니다. 첫 화면은 케이블만 파는 선택지입니다. 8 dBi, N 암 단자, 길이 약 40 cm입니다. 판매 화면에는 868, 900, 915 MHz라고만 적혀 있어 922.1 MHz 성능은 거리 시험으로 확인합니다. |
| [IPEX → SMA 암 선, 15 cm (5개 묶음)](https://ko.aliexpress.com/item/1005009937311685.html) | LoRa 모듈의 아주 작은 단자(IPEX)를 케이스 벽의 튼튼한 나사 단자(SMA)로 바꿔 주는 짧은 선입니다. | 🔌 꽂음 | 1개 (묶음이라 예비 4개) | 6,970원 (5개) | 86묶음, 1월 5\~11일 도착 | ⚠️ 고를 때 "IPX to SMA-K", 15CM를 고릅니다. 다른 하나는 RP-SMA라 전기가 안 통합니다. IPEX-1(U.FL)로 보고 골랐습니다. 모듈 설명서에는 "IPEX"라고만 적혀 있어서, 꽂기 전에 크기가 맞는지 눈으로 확인합니다. |
| [N 수 – SMA 수 RG58 선, 50 cm](https://ko.aliexpress.com/item/1005003461022228.html) | 케이스와 야기 안테나를 잇는 선입니다. | 🔌 꽂음 | 1개 | 6,500원 이하 (1 m 가격) | 50 cm 선택 가능, 1 m는 품절 | ⚠️ 고를 때 No 13(SMA 수, N 수), 50CM를 고릅니다. 야기는 N 암, 케이스는 SMA 암이라 양쪽이 모두 수놈이어야 합니다. 손실은 922 MHz에서 50 cm에 약 0.3 dB입니다. |
| [USB-C 데이터 케이블 3 m](https://www.devicemart.co.kr/goods/search?search_text=USB+C+3m) | 지상국에 전원을 주고 데이터를 노트북으로 보냅니다. 이 선은 길어도 전파 세기가 줄지 않습니다. | 🔌 꽂음 | 1개 | 상품 화면에서 확인 (약 8,000원) | 흔한 부품 | ⚠️ "충전 전용"은 안 됩니다. "데이터 전송"이라고 적힌 것을 삽니다. 플러그 몸통이 폭 12 mm, 높이 7 mm보다 크면 케이스 구멍에 안 들어갑니다. |
| [HELTEC LoRa 안테나 2 dBi (868~915 MHz, IPEX-1)](https://www.devicemart.co.kr/goods/view?no=14898702) | 로켓 상태를 지상국으로 보내는 비지향성 안테나입니다. 길이 45 mm 막대에 10 cm 동축선과 IPEX-1 플러그가 이미 달려 있습니다. | 🔌 꽂음 | 2개 (보드마다 1개) | 3,500원 | 구매 가능 (해외, 약 1주, 반품 불가) | ⚠️ 50 Ω, 세로 편파, 1.13 mm 동축선 10 cm. 팀 무선 계획서의 2 dBi, 케이블 15 cm 이내 조건과 맞습니다. 다만 규격은 915 MHz까지이고 우리는 922.1 MHz를 쓰니 거리 시험으로 확인합니다. E22 설명서에는 IPEX라고만 적혀 있어, 받으면 딸깍 끼워지는지부터 봅니다. |
| [M2 × 6 mm 나사 4개](https://www.devicemart.co.kr/goods/search?search_text=M2+6mm) | 기판을 케이스 받침 기둥에 고정합니다. | 🔩 나사 조립 | 4개 | 상품 화면에서 확인 | 흔한 부품 | 구멍이 2.03 mm라 빡빡할 수 있습니다. 안 들어가면 2.2 mm 드릴로 살짝만 넓힙니다. |
| [M3 × 10 mm 나사 8개](https://www.devicemart.co.kr/goods/search?search_text=M3+10mm) | 뚜껑 네 곳, 손잡이 판 네 곳을 고정합니다. | 🔩 나사 조립 | 8개, M3 너트 4개 | 상품 화면에서 확인 | 흔한 부품 | 뚜껑 나사는 플라스틱 기둥의 2.5 mm 구멍에 바로 박습니다. |

<!-- 지상국표 끝 -->

## 지금 상태

| 층 | 상태 |
| --- | --- |
| 센서층 (맨 위, GPS와 LED 커넥터 포함) | 가안 |
| 제어층 | PCB v0.4 데이터로 그림. 구리 면은 쿠퍼를 깐 모습을 근사 |
| 전원층, 배터리 | 가안 |
| 동체 장착 | 가안. 동체 안지름 100 mm는 가정값 |
| 지상국 | 기판 도착(2026-12-31). 케이스와 손잡이는 제안 |
| 점화층 2개 | 담당자 정보를 받은 뒤 추가 |

초록 기판은 실제 설계 데이터, 흰 기판은 가안입니다. 가안의 부품과 위치는 제안이며 확정이 아닙니다.

글자 로고는 모든 층에, 그림 로고는 맨 위 센서층에 넣었습니다. 제어층은 PCB v0.4에 실제로 들어 있고, 나머지 층은 넣을 자리를 잡아 둔 것입니다. 자리는 `data/avionics.js`의 `art`에서 바꿉니다.

## 내 층의 거버 넣기

**잠깐 확인할 때:** 페이지에서 층을 누르고 "거버 zip으로 보기"를 누릅니다. 외곽, 장착 구멍, 버스 구멍이 공통 규격과 맞는지도 알려 줍니다. 이 방법은 저장되지 않습니다.

**모두에게 보이게 할 때:**

1. 거버 zip을 `gerber/` 폴더에 넣습니다. 예: `gerber/sensor.zip`
2. `data/avionics.js`에서 그 층의 `gerber: null`을 `gerber: 'gerber/sensor.zip'`으로 바꿉니다.
3. 부품 목록(`parts`)의 이름, 좌표, 크기를 실제 값으로 고치고 `state`를 `'done'`으로 바꿉니다.

이 방법은 웹 주소로 열 때만 됩니다. 내 컴퓨터에서 볼 때는 이 폴더에서 `python -m http.server`를 실행하고 `http://localhost:8000`을 엽니다.

EasyEDA와 KiCad에서 뽑은 거버로 시험했습니다. 외곽선(GKO 또는 Edge_Cuts)이 zip에 꼭 있어야 합니다.

## 동체에 장착한 모습

아래쪽의 "동체 투시"와 "바깥 모습" 버튼으로 봅니다. 동체 지름, 구멍, 점검창, 포드는 `data/avionics.js`의 `mount`에서 고칩니다. "장착" 탭에서 항목을 누르면 핀별 선 연결, 사용 방법, 설계과에 부탁할 것이 나옵니다. 전원 핀, 문 두 개, 엄빌리컬은 버튼으로 움직여 볼 수 있습니다. 엄빌리컬의 이륙 감지 신호는 예비 핀 GP8(버스 21번)을 제안한 것이며 스펙 문서에는 아직 반영하지 않았습니다.

3D에서 부품을 누르면 설명, 구매처, 재고, 데이터시트가 나옵니다. `data/shop.js`에서 고치고 `python tools/readme_table.py`를 실행하면 위의 표도 바뀝니다.

외피가 탄소섬유라 안테나와 GPS는 플라스틱 포드에 넣은 모습으로 그렸습니다.

## 발사 과정

[발사 과정 화면](https://n0thing070325.github.io/anam8-avionics-3d/flight.html)은 조립 확인부터 회수까지 15단계를 3D 애니메이션과 순서도로 보여 줍니다.

1. 준비: 핀을 꽂은 채 조립 확인 → 발사대에 세우기 → 엄빌리컬 붙이기 → 제거 핀 뽑기 → 전원이 세 층으로 퍼짐 → 스스로 점검 → 지상국에서 값 확인 → 물러나고 대기
2. 비행: 점화 → 이륙, 엄빌리컬 분리 → 상승 → 최고점, 낙하산 사출 → 낙하산으로 하강
3. 회수: 착지, 부저 → 핀을 꽂아 끄고 기록 꺼내기

엄빌리컬은 제거 핀보다 먼저 붙입니다. 반대로 하면 켜지는 순간 커넥터가 떨어진 상태라 프로그램이 이륙으로 오해할 수 있습니다. 점화와 사출 방식, 판단 기준 숫자는 아직 정하지 않았습니다. 글은 `data/flight.js`에서 고칩니다.

## 파일

| 파일 | 내용 |
| --- | --- |
| `data/avionics.js` | 층, 부품, 커넥터, 배터리, 정할 것. 보통은 이 파일만 고칩니다 |
| `data/shop.js` | 부품 설명, 구매처, 가격, 재고, 데이터시트, 납땜 방법 |
| `data/spots.js` | 구멍, 시험 단자 설명 (왜 있는지, 어떻게 쓰는지) |
| `data/flight.js`, `flight.html`, `flight.js` | 발사 과정 순서도의 글, 화면, 움직임 |
| `model.js` | 에비오닉스 3D 모형. 에비오닉스 화면과 발사 과정 화면이 함께 씁니다 |
| `data/ground.js` | 지상국 부품, 케이스 치수, 안테나, 통신 규칙, 계획 |
| `data/board-ground.js` | 주문한 지상국 거버에서 뽑은 그림 데이터 |
| `data/logo.js` | 고로켓 로고 (선과 면 좌표) |
| `ground.html`, `ground.js`, `kit.js` | 지상국 화면 |
| `ask.js` | Claude 질문창. claude.ai에서 열었을 때만 답합니다. API 키는 없습니다 |
| `data/board-control.js` | 제어층 PCB에서 뽑은 그림 데이터 |
| `tools/easyeda_to_view.py` | EasyEDA PCB JSON을 위 형식으로 바꾸는 스크립트 |
| `tools/readme_table.py` | `data/shop.js`로 README의 부품 표를 다시 만드는 스크립트 |
| `gerber.js` | 거버, 드릴 해석기 |
| `app.js`, `style.css` | 화면 |
| `lib/` | three.js r128 (MIT) |

## 층간 간격 17 mm인 이유

Pico와 센서는 기판에 납땜하지 않고 소켓에 꽂습니다. 소켓 8.5 mm, 핀헤더 플라스틱 2.5 mm, 모듈 약 4.6 mm를 더하면 약 15.6 mm입니다. 위 기판 아랫면에 튀어나온 납땜까지 피하려고 17 mm로 정했습니다. 적층 헤더는 소켓 11 mm, 핀 12.2 mm라 이 간격에서 약 4.6 mm 물립니다(12.2 − 1.6 − (17 − 11)).

## 치수 출처

- [Pololu S9V11F3S5](https://www.pololu.com/product/2872), [Pololu U3V16F5](https://www.pololu.com/product/4941)
- [Adafruit BNO055](https://www.adafruit.com/product/4646), [적층 헤더 도면](https://ko.aliexpress.com/item/33047632765.html)
- [Overlander 1S 1000mAh](https://nexusmodels.co.uk/products/overlander-1000mah-3-7v-1s-25c-lipo-battery-jst-bec-connector-2809) (배터리 크기 예시. 이 제품의 단자는 JST입니다)
- BE-220은 판매 화면의 22 × 20 × 6 mm를 썼습니다. XT30, JST XH, 스위치의 크기는 근삿값입니다.
