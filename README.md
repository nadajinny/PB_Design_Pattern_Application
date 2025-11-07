# 🧩 Design Patterns Integration Demo (Vue + TypeScript)

Vue 3 + TypeScript 환경에서 Builder, Facade, Strategy 세 가지 패턴을 한 번에 체험할 수 있는 실습 프로젝트입니다. 버튼 한 번으로 패턴별 데모를 순차 실행하며, 콘솔과 화면 내 로그 박스에서 결과를 동시에 확인할 수 있습니다.

## 📘 개요
- 디자인 패턴을 시각적으로 학습할 수 있는 통합 데모
- 버튼 클릭 시 Builder → Facade → Strategy 순으로 실행
- 실행 로그는 콘솔과 UI 로그 박스에 함께 출력

## 🧱 구현한 패턴
| 분류 | 패턴명 | 역할 요약 |
| --- | --- | --- |
| 생성 (Creational) | 🧱 **Builder** | 복잡한 객체(TripRequest)를 단계별로 유연하게 생성 |
| 구조 (Structural) | 🪄 **Facade** | 여러 서브 시스템(항공권, 호텔, 날씨 API)를 단일 인터페이스로 통합 |
| 행위 (Behavioral) | 🧩 **Strategy** | 여행 추천 전략(가성비, 럭셔리, 모험)을 런타임에 교체 가능 |

## 🗂️ 프로젝트 구조
```
src/
├── App.vue                      # 메인 UI (버튼 + 로그 출력)
└── designPatterns/
    ├── builderPattern.ts        # Builder 패턴
    ├── facadePattern.ts         # Facade 패턴
    ├── strategyPattern.ts       # Strategy 패턴
    └── patternDemo.ts           # 세 패턴 실행 통합 함수
```

## 🧠 패턴별 개념 요약
### 🧱 Builder Pattern
복잡한 객체를 단계적으로 생성합니다. `TripBuilder`는 목적지, 기간, 숙소, 활동을 차례로 설정하고 `build()`로 완성된 `TripRequest`를 반환합니다.

```ts
const trip = new TripBuilder()
  .setDestination("파리")
  .setDays(5)
  .setHotel("에펠 뷰 호텔")
  .addActivity("루브르 방문")
  .addActivity("세느강 유람선")
  .build();
```

### 🪄 Facade Pattern
복잡한 하위 시스템을 단순한 인터페이스로 묶습니다. `TravelFacade`가 FlightBooking, HotelBooking, WeatherService를 감싸 `arrangeTrip()` 한 번으로 여행을 준비합니다.

```ts
const facade = new TravelFacade();
facade.arrangeTrip("파리", "에펠 뷰 호텔");
```

### 🧩 Strategy Pattern
알고리즘(여행 추천 전략)을 런타임에 교체합니다. `TravelContext`는 전략 객체를 바꿔가며 서로 다른 여행 플랜을 즉시 보여줍니다.

```ts
const context = new TravelContext(new BudgetStrategy());
context.showPlan();           // 💸 가성비 여행
context.setStrategy(new LuxuryStrategy());
context.showPlan();           // 👑 럭셔리 여행
```

## 💻 실행 방법
1. 의존성 설치: `npm install`
2. 개발 서버 실행: `npm run dev`
3. 브라우저 접속: http://localhost:5173
4. 화면의 **Run 3 Patterns** 버튼을 클릭하면 Builder → Facade → Strategy 순으로 로그가 출력됩니다.

## 🎨 실행 예시
```
🏗️ [Builder] 여행 요청 객체 생성 중...
✅ 생성 완료: { "destination": "파리", "days": 5, "hotel": "에펠 뷰 호텔", "activities": [...] }

🏢 [Facade] 간단한 여행 예약 호출 시작
🌤️ 파리의 날씨는 맑음 (기온 24℃)
✈️ 항공권 예약 완료 → 파리
🏨 호텔 예약 완료 → 에펠 뷰 호텔
✅ 모든 예약 완료

🧭 [Strategy] 여행 추천 전략 변경 데모
💸 [Budget] 무료 명소 탐방 + 현지 시장 구경
👑 [Luxury] 미슐랭 레스토랑 + 5성급 스파 투어
🧗 [Adventure] 패러글라이딩 + 산악 자전거 코스
🎯 통합 데모 완료
```

## 🖥️ UI 미리보기
![UI Preview 1](image/1.png)
![UI Preview 2](image/2.png)
![UI Preview 3](image/3.png)
