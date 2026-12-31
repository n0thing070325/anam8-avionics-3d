# ANAM8 에비오닉스 3D 뷰어

> 설계과와 이야기하려고 만든 **개념도**입니다. 대략 이런 느낌으로만 봐 주세요. 치수, 위치, 부품은 바뀔 수 있습니다.

ANAM8 에비오닉스 스택을 브라우저에서 돌려 보는 페이지입니다. 층별 부품, 커넥터, 배터리, 전원 경로와 아직 정하지 않은 항목을 함께 보여 줍니다.

## 여는 법

웹: https://n0thing070325.github.io/anam8-avionics-3d/ (로그인 필요 없음)

**[부품과 구매처 바로 가기](#부품과-구매처)**

인터넷 없이 보려면 이 저장소를 내려받아 `index.html`을 더블클릭하면 됩니다. 설치할 것은 없습니다.

## 부품과 구매처

부품 이름을 누르면 구매 페이지가 열립니다. 가격은 2026-12-31 디바이스마트 기준이고, 개당 부가세 별도입니다. 주문 전에 다시 확인하세요.

**확인** 칸의 ✅는 데이터시트나 판매 페이지의 규격이 우리 회로와 맞는 것, ⚠️는 사기 전이나 받은 뒤에 더 확인할 것이 있는 것입니다.

### 상태 LED

| 부품 (구매 링크) | 무엇인가 | 필요 | 가격 | 확인 | 데이터시트 |
| --- | --- | --- | --- | --- | --- |
| [WS2812B 8개 막대 모듈 (SZH-LD085)](https://www.devicemart.co.kr/goods/view?no=1326929) | 로켓 상태를 색으로 보여 주는 LED 막대. 동체 바깥 포드에 넣습니다. | 1개 | 900원 | ✅ 길이 57 mm, 4\~7 V. LED 데이터시트는 3.5\~5.3 V라서 5 V를 넣으면 둘 다 맞습니다. 호환품이라 색 순서가 제각각일 수 있으니 받으면 먼저 켜 봅니다. | [열기](https://cdn-shop.adafruit.com/datasheets/WS2812B.pdf) |
| [74AHCT125 레벨 변환](https://www.devicemart.co.kr/goods/view?no=15818914) | Pico의 약한 신호(3.3 V)를 LED가 알아듣는 5 V로 키우는 칩. GPS층. | 1개 | 2,800원 | ✅ 4.5\~5.5 V. Pico의 3.3 V 신호를 5 V로 올립니다. 시험용 DIP이며, 기판에는 작은 74AHCT1G125를 씁니다. | [열기](https://www.ti.com/lit/ds/symlink/sn74ahct125.pdf) |

### 전원 스위치

| 부품 (구매 링크) | 무엇인가 | 필요 | 가격 | 확인 | 데이터시트 |
| --- | --- | --- | --- | --- | --- |
| [OMRON SS-5GL](https://www.devicemart.co.kr/goods/view?no=12719431) | 핀을 뽑으면 전원이 켜지는 작은 레버 스위치. 전원층. | 1개 | 980원 | ✅ 직류 30 V에서 4 A. 우리는 약 0.5 A입니다. 누르는 힘은 데이터시트 0.49 N, 판매 페이지 1.47 N으로 달라 받아서 확인합니다. 핀(지름 3 mm)은 따로 구합니다. | [열기](https://omronfs.omron.com/en_US/ecb/products/pdf/en-ss.pdf) |

### 엄빌리컬

| 부품 (구매 링크) | 무엇인가 | 필요 | 가격 | 확인 | 데이터시트 |
| --- | --- | --- | --- | --- | --- |
| [Adafruit 5413 자석 커넥터 5접점, 암수 한 쌍](https://www.devicemart.co.kr/goods/view?no=15777669) | 발사대와 로켓을 잇고, 로켓이 올라가면 떨어지는 자석 커넥터. 엄빌리컬 포드. | 1쌍 | 12,700원 | ⚠️ 간격 2.54 mm, 약 20.1 × 4.2 mm. 해외 배송 약 2주. 전류 규격과 떨어지는 힘은 찾지 못했습니다. 0.5 A를 흘려 발열과 떨어지는 힘을 재고 나서 확정합니다. | - |

### 기판과 선을 잇는 커넥터 (JST XH, 2.5 mm)

| 부품 (구매 링크) | 무엇인가 | 필요 | 가격 | 확인 | 데이터시트 |
| --- | --- | --- | --- | --- | --- |
| [S4B-XH-A 기판용 4핀, 옆으로 꽂음](https://www.devicemart.co.kr/goods/search?keyword_log_flag=Y&search_text=S4B-XH-A) | 기판에 납땜하는 4핀 소켓. 엄빌리컬과 GPS 선을 꽂습니다. | 2개 | 약 180원 | ✅ 3 A, 250 V. 링크 화면 아래쪽 LCSC 항목에서 S4B-XH-A(LF)(SN)를 고릅니다. 5개부터 살 수 있습니다. 맨 위 상품은 500개부터입니다. | [열기](https://www.jst.com/wp-content/uploads/2021/01/eXH-new.pdf) |
| [S3B-XH-A 기판용 3핀, 옆으로 꽂음](https://www.devicemart.co.kr/goods/search?keyword_log_flag=Y&search_text=S3B-XH-A) | 기판에 납땜하는 3핀 소켓. LED 선을 꽂습니다. | 1개 | 약 190원 | ✅ 3 A, 250 V. 링크 화면 아래쪽 LCSC 항목에서 S3B-XH-A(LF)(SN)를 고릅니다. 10개부터 살 수 있습니다. 맨 위 상품은 품절입니다. | [열기](https://www.jst.com/wp-content/uploads/2021/01/eXH-new.pdf) |
| [XHP-4 선 쪽 4핀 하우징](https://www.devicemart.co.kr/goods/view?no=10916095) | 4핀 소켓에 꽂는 선 쪽 플라스틱 플러그. | 2개 | 80원 | ✅ 10개부터 주문. S4B-XH-A와 짝입니다. | [열기](https://www.jst.com/wp-content/uploads/2021/01/eXH-new.pdf) |
| [XHP-3 선 쪽 3핀 하우징](https://www.devicemart.co.kr/goods/view?no=10916094) | 3핀 소켓에 꽂는 선 쪽 플라스틱 플러그. | 1개 | 60원 | ✅ 10개부터 주문. S3B-XH-A와 짝입니다. | [열기](https://www.jst.com/wp-content/uploads/2021/01/eXH-new.pdf) |
| [SXH-001T-P0.6 압착 단자](https://www.devicemart.co.kr/goods/search?keyword_log_flag=Y&search_text=SXH-001T-P0.6) | 전선 끝에 눌러 붙여 플러그 안에 끼우는 금속 단자. | 11개 | 30원 | ✅ 100개부터 주문. 전선 굵기 AWG 22\~28. 전용 압착기가 필요하고, 없으면 압착된 XH 케이블을 삽니다. | [열기](https://www.jst.com/wp-content/uploads/2021/01/eXH-new.pdf) |
| [24AWG 실리콘 전선 6색](https://www.devicemart.co.kr/goods/view?no=12375538) | 기판에서 포드까지 가는 전선. | 1세트 | 24,000원 | ✅ XH 단자의 AWG 22\~28 범위 안입니다. 동아리에 있으면 살 필요가 없습니다. | - |

### 배터리

| 부품 (구매 링크) | 무엇인가 | 필요 | 가격 | 확인 | 데이터시트 |
| --- | --- | --- | --- | --- | --- |
| [XT30PW-M 기판용](https://www.devicemart.co.kr/goods/view?no=15706702) | 배터리를 꽂는 기판용 노란 커넥터. 전원층. | 1개 | 690원 | ✅ 옆으로 꽂는 수 커넥터. 우리 전류는 약 0.5 A라 여유가 큽니다. | [열기](https://datasheet.lcsc.com/datasheet/pdf/f40c503d729038bd14858056d73ccb74.pdf?productCode=C431092) |
| [XT30U 암수 세트](https://www.devicemart.co.kr/goods/view?no=1153502) | 배터리 선에 다는 짝 커넥터. | 1세트 | 1,000원 | ✅ 15 A, AWG 16\~20. 암 커넥터를 배터리 선에 납땜합니다. | - |
| [1S 3.7 V 1000 mAh KC인증 (TW102050)](https://www.devicemart.co.kr/goods/view?no=15282246) | 로켓 전체에 전기를 주는 배터리. 스택 맨 아래 칸. | 1개 | 6,000원 표시 | ⚠️ 20 × 50 × 10 mm. 커넥터가 Molex 1.25 mm라 XT30으로 바꿔야 합니다. 연속 방전 전류와 보호회로는 판매처에 물어봅니다. | - |

### GPS와 LoRa 안테나

| 부품 (구매 링크) | 무엇인가 | 필요 | 가격 | 확인 | 데이터시트 |
| --- | --- | --- | --- | --- | --- |
| [Beitian BE-220](https://www.devicemart.co.kr/goods/view?no=15139405) | 로켓 위치를 알려 주는 GPS 모듈. GPS 포드. | 1개 | 25,000원 | ✅ 3.6\~5.5 V라 5 V를 넣어도 됩니다. 이미 가지고 있으면 사지 않습니다. | - |
| [HELTEC U.FL 스틱 안테나 915 MHz](https://www.devicemart.co.kr/goods/view?no=14898693) | 로켓 상태를 지상국으로 보내는 무선 안테나. LoRa 포드. | 1개 | 4,500원 | ⚠️ 50 Ω. 920 MHz대에 가깝지만 길이와 정확한 대역은 확인해야 합니다. E22 설명서에는 단자가 IPEX라고만 나와서 1세대가 맞는지 실물로 확인합니다. | - |

### 모듈과 제어층 칩

제어층 칩은 PCB 제조사에 조립을 맡기면 따로 사지 않아도 됩니다. 번호는 LCSC/JLCPCB 부품 번호입니다.

| 부품 (제품 링크) | 무엇인가 | 쓰는 곳 | 번호 |
| --- | --- | --- | --- |
| [Raspberry Pi Pico 2](https://www.raspberrypi.com/products/raspberry-pi-pico-2/) | 전체를 제어하는 컴퓨터 보드 | 제어층 | - |
| [E22-900M22S](https://jlcpcb.com/partdetail/C411293) | 지상국과 통신하는 LoRa 무선 모듈 ([제조사 페이지](https://www.cdebyte.com/products/E22-900M22S)) | 제어층 | C411293 |
| [TF-020](https://www.lcsc.com/product-detail/C961681.html) | 비행 기록을 남기는 microSD 카드 소켓 | 제어층 | C961681 |
| [B5819W](https://www.lcsc.com/product-detail/C8598.html) | USB와 배터리 전원이 거꾸로 흐르지 않게 막는 다이오드 | 제어층 | C8598 |
| [100 µF 16 V 커패시터](https://www.lcsc.com/product-detail/C51953428.html) | 무선 송신 때 전압이 출렁이지 않게 잡아 주는 부품 | 제어층 | C51953428 |
| [100 nF 커패시터](https://www.lcsc.com/product-detail/C1711.html) | 칩 전원의 잡음을 줄이는 부품 | 제어층 | C1711 |
| [10 µF 커패시터](https://www.lcsc.com/product-detail/C48579580.html) | 칩 전원을 안정시키는 부품 | 제어층 | C48579580 |
| [100 kΩ 저항](https://www.lcsc.com/product-detail/C149504.html) | 배터리 전압을 재려고 나누는 저항 | 제어층 | C149504 |
| [10 kΩ 저항](https://www.lcsc.com/product-detail/C17414.html) | 신호의 기본값을 정하는 풀업 저항 | 제어층 | C17414 |
| [Adafruit BMP388](https://www.adafruit.com/product/3966) | 기압으로 고도를 재는 센서 | 센서층 (가안) | - |
| [Adafruit BNO055](https://www.adafruit.com/product/2472) | 기울기와 가속도를 재는 센서 | 센서층 (가안) | - |
| [Pololu S9V11F3S5](https://www.pololu.com/product/2872) | 배터리로 3.3 V를 만드는 모듈 | 전원층 (가안) | - |
| [Pololu U3V16F5](https://www.pololu.com/product/4941) | 배터리로 5 V를 만드는 모듈 | 전원층 (가안) | - |
| [Adafruit 2223 적층 헤더](https://www.adafruit.com/product/2223) | 층과 층을 잇는 40핀 커넥터 | 모든 층 | - |

전원 선택 회로와 퓨즈는 전원층 회로를 설계하면서 정합니다.

## 지금 상태

| 층 | 상태 |
| --- | --- |
| GPS층 | 가안 |
| 제어층 | PCB v0.1 데이터로 그림. 구리 면은 쿠퍼를 깐 모습을 근사 |
| 센서층 | 가안 |
| 전원층, 배터리 | 가안 |
| 동체 장착 | 가안. 동체 안지름 100 mm는 가정값 |
| 점화층 2개 | 담당자 정보를 받은 뒤 추가 |

초록 기판은 실제 설계 데이터, 흰 기판은 가안입니다. 가안의 부품과 위치는 제안이며 확정이 아닙니다.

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

"구매" 탭에는 실제 판매 제품, 가격, 데이터시트와 맞춰 본 결과가 있습니다. `data/avionics.js`의 `buy`에서 고치고, 위의 표도 함께 고칩니다.

외피가 탄소섬유라 안테나와 GPS는 플라스틱 포드에 넣은 모습으로 그렸습니다.

## 파일

| 파일 | 내용 |
| --- | --- |
| `data/avionics.js` | 층, 부품, 커넥터, 배터리, 정할 것. 보통은 이 파일만 고칩니다 |
| `data/board-control.js` | 제어층 PCB에서 뽑은 그림 데이터 |
| `tools/easyeda_to_view.py` | EasyEDA PCB JSON을 위 형식으로 바꾸는 스크립트 |
| `gerber.js` | 거버, 드릴 해석기 |
| `app.js`, `style.css` | 화면 |
| `lib/` | three.js r128 (MIT) |

## 치수 출처

- [Pololu S9V11F3S5](https://www.pololu.com/product/2872), [Pololu U3V16F5](https://www.pololu.com/product/4941)
- [Adafruit BNO055](https://www.adafruit.com/products/2472), [Adafruit 2223 적층 헤더](https://www.adafruit.com/products/2223)
- [Overlander 1S 1000mAh](https://nexusmodels.co.uk/products/overlander-1000mah-3-7v-1s-25c-lipo-battery-jst-bec-connector-2809) (배터리 크기 예시. 이 제품의 단자는 JST입니다)
- BE-220은 치수를 찾지 못해 같은 계열 BN-220 값을 썼습니다. XT30, JST XH, 스위치, 부저의 크기는 근삿값입니다.
