class FlightBooking {
  bookFlight(destination: string): string {
    return `✈️ 항공권 예약 완료 → ${destination}`
  }
}

class HotelBooking {
  bookHotel(hotel: string): string {
    return `🏨 호텔 예약 완료 → ${hotel}`
  }
}

class WeatherService {
  getForecast(destination: string): string {
    return `🌤️ ${destination}의 날씨는 맑음 (기온 24℃)`
  }
}

export class TravelFacade {
  private flight = new FlightBooking()
  private hotel = new HotelBooking()
  private weather = new WeatherService()

  constructor(private pushLog: (msg: string) => void) {}

  arrangeTrip(destination: string, hotel: string): void {
    this.pushLog(this.weather.getForecast(destination))
    this.pushLog(this.flight.bookFlight(destination))
    this.pushLog(this.hotel.bookHotel(hotel))
  }
}
