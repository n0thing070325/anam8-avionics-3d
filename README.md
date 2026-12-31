# ANAM8 에비오닉스 3D 뷰어

> 설계과와 이야기하려고 만든 **개념도**입니다. 대략 이런 느낌으로만 봐 주세요. 치수, 위치, 부품은 바뀔 수 있습니다.

ANAM8 에비오닉스 스택을 브라우저에서 돌려 보는 페이지입니다. 층별 부품, 커넥터, 배터리, 전원 경로와 아직 정하지 않은 항목을 함께 보여 줍니다.

## 여는 법

웹: https://n0thing070325.github.io/anam8-avionics-3d/ (로그인 필요 없음)

인터넷 없이 보려면 이 저장소를 내려받아 `index.html`을 더블클릭하면 됩니다. 설치할 것은 없습니다.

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

"구매" 탭에는 실제 판매 제품, 가격, 데이터시트와 맞춰 본 결과가 있습니다. `data/avionics.js`의 `buy`에서 고칩니다.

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
