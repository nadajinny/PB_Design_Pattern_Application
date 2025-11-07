import { TripBuilder } from './builderPattern'
import { TravelFacade } from './facadePattern'
import { TravelContext, BudgetStrategy, LuxuryStrategy, AdventureStrategy } from './strategyPattern'

export function runAllPatterns(pushLog: (msg: string) => void) {
  pushLog('====== [Design Pattern Integration Demo] ======')

  // [1] Builder Pattern
  pushLog('🏗️ [Builder] 여행 요청 객체 생성 중...')
  const trip = new TripBuilder()
    .setDestination('파리')
    .setDays(5)
    .setHotel('에펠 뷰 호텔')
    .addActivity('루브르 박물관 방문')
    .addActivity('세느강 유람선')
    .build()
  pushLog(`✅ 생성 완료: ${JSON.stringify(trip, null, 2)}`)

  // [2] Facade Pattern
  pushLog('\n🏢 [Facade] 간단한 여행 예약 호출 시작')
  const facade = new TravelFacade(pushLog)
  facade.arrangeTrip(trip.destination, trip.hotel!)
  pushLog('✅ 모든 예약 완료')

  // [3] Strategy Pattern
  pushLog('\n🧭 [Strategy] 여행 추천 전략 변경 데모')
  const context = new TravelContext(new BudgetStrategy(), pushLog)
  context.showPlan()
  context.setStrategy(new LuxuryStrategy())
  context.showPlan()
  context.setStrategy(new AdventureStrategy())
  context.showPlan()

  pushLog('\n🎯 통합 데모 완료')
}
