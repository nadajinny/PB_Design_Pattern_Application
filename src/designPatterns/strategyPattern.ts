interface TravelStrategy {
  recommendActivities(pushLog: (msg: string) => void): void
}

export class BudgetStrategy implements TravelStrategy {
  recommendActivities(pushLog: (msg: string) => void): void {
    pushLog('💸 [Budget] 무료 명소 탐방 + 현지 시장 구경')
  }
}

export class LuxuryStrategy implements TravelStrategy {
  recommendActivities(pushLog: (msg: string) => void): void {
    pushLog('👑 [Luxury] 미슐랭 레스토랑 + 5성급 스파 투어')
  }
}

export class AdventureStrategy implements TravelStrategy {
  recommendActivities(pushLog: (msg: string) => void): void {
    pushLog('🧗 [Adventure] 패러글라이딩 + 산악 자전거 코스')
  }
}

export class TravelContext {
  constructor(
    private strategy: TravelStrategy,
    private pushLog: (msg: string) => void,
  ) {}

  setStrategy(strategy: TravelStrategy): void {
    this.strategy = strategy
  }

  showPlan(): void {
    this.strategy.recommendActivities(this.pushLog)
  }
}
