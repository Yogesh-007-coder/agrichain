from app.adapters.interfaces import (
    CropPrice,
    EscrowResult,
    GradeResult,
    LoginResult,
    WeatherHazard,
)


class RealAuthAdapter:
    def login(self, role: str, user_id: int, display_name: str) -> LoginResult:
        raise NotImplementedError("TODO: implement phone OTP authentication and token issuance.")


class RealPaymentAdapter:
    def hold_escrow(self, order_id: int, amount: float) -> EscrowResult:
        raise NotImplementedError("TODO: integrate a payment gateway escrow/authorization API.")

    def release_escrow(self, reference: str) -> EscrowResult:
        raise NotImplementedError("TODO: release escrow through the configured payment gateway.")


class RealPriceAdapter:
    def get_prices(self) -> list[CropPrice]:
        raise NotImplementedError("TODO: fetch and map Tamil Nadu Agmarknet data.gov.in prices.")


class RealWeatherAdapter:
    def get_hazards(self, route: str) -> list[WeatherHazard]:
        raise NotImplementedError("TODO: fetch Open-Meteo data and map route hazards.")


class RealNotificationAdapter:
    def deliver(self, user_id: int, title: str, message: str, category: str) -> dict:
        raise NotImplementedError("TODO: deliver SMS/push notifications using a provider.")


class RealGradingAdapter:
    def grade(self, image_bytes: bytes) -> GradeResult:
        raise NotImplementedError("TODO: implement the OpenCV grading pipeline in Phase 2.")
