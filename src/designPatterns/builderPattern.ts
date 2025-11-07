// ===========================================================
// [Creational] Builder Pattern - 여행 요청 객체를 단계적으로 생성
// ===========================================================

export class TripRequest {
  constructor(
    public destination: string,
    public days: number,
    public hotel?: string,
    public activities: string[] = [],
  ) {}
}

export class TripBuilder {
  private destination!: string
  private days!: number
  private hotel?: string
  private activities: string[] = []

  setDestination(dest: string): TripBuilder {
    this.destination = dest
    return this
  }

  setDays(days: number): TripBuilder {
    this.days = days
    return this
  }

  setHotel(hotel: string): TripBuilder {
    this.hotel = hotel
    return this
  }

  addActivity(activity: string): TripBuilder {
    this.activities.push(activity)
    return this
  }

  build(): TripRequest {
    return new TripRequest(this.destination, this.days, this.hotel, this.activities)
  }
}

export function demoBuilderPattern(): TripRequest {
  console.log('🏗️ [Builder] 여행 요청 객체 생성 중...')

  const trip = new TripBuilder()
    .setDestination('파리')
    .setDays(5)
    .setHotel('에펠 뷰 호텔')
    .addActivity('루브르 박물관 방문')
    .addActivity('세느강 유람선')
    .build()

  console.log('✅ 생성 완료:', trip)
  return trip
}
