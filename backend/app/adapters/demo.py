from datetime import date, datetime
from uuid import uuid4

from app.adapters.interfaces import (
    CropPrice,
    EscrowResult,
    GradeResult,
    LoginResult,
    WeatherHazard,
)


class DemoAuthAdapter:
    def login(self, role: str, user_id: int, display_name: str) -> LoginResult:
        return LoginResult(
            user_id=user_id,
            role=role,
            display_name=display_name,
            access_token=f"demo-{uuid4().hex}",
            is_demo=True,
        )


class DemoPaymentAdapter:
    def hold_escrow(self, order_id: int, amount: float) -> EscrowResult:
        if amount <= 0:
            raise ValueError("Escrow amount must be greater than zero.")
        return EscrowResult("held", f"DEMO-ESCROW-{order_id}", amount, datetime.utcnow())

    def release_escrow(self, reference: str) -> EscrowResult:
        return EscrowResult("released", reference, 0, datetime.utcnow())


class DemoPriceAdapter:
    def get_prices(self) -> list[CropPrice]:
        observed_on = date.today().isoformat()
        rows = [
            ("Tomato", "MGR Market, Coimbatore", "Coimbatore", 24, 31, 38),
            ("Onion", "Annur Uzhavar Sandhai", "Coimbatore", 28, 35, 42),
            ("Brinjal", "Sulur Market", "Coimbatore", 32, 39, 46),
            ("Banana", "Palladam Market", "Tiruppur", 19, 24, 30),
            ("Rice", "Tiruppur Regulated Market", "Tiruppur", 42, 48, 55),
        ]
        return [
            CropPrice(crop, market, district, low, modal, high, observed_on)
            for crop, market, district, low, modal, high in rows
        ]


class DemoWeatherAdapter:
    def get_hazards(self, route: str) -> list[WeatherHazard]:
        return [
            WeatherHazard(
                route=route,
                village="Sulur",
                hazard="Heavy rain",
                severity="moderate",
                message="Demo alert: allow extra travel time and protect produce from rain.",
            )
        ]


class DemoNotificationAdapter:
    def deliver(self, user_id: int, title: str, message: str, category: str) -> dict:
        return {
            "user_id": user_id,
            "title": title,
            "message": message,
            "category": category,
            "channel": "in_app",
            "is_demo": True,
            "created_at": datetime.utcnow().isoformat(),
        }


class DemoGradingAdapter:
    """Explicit placeholder until Phase 2 adds image-based OpenCV grading."""

    def grade(self, image_bytes: bytes) -> GradeResult:
        if not image_bytes:
            raise ValueError("An image is required for grading.")
        return GradeResult(
            grade="B",
            score=78,
            breakdown={"colour": 80, "size_uniformity": 76, "blemish_ratio": 78},
            explanation=(
                "Simulated demo result only. Phase 2 will calculate an indicative "
                "grade from the uploaded image using OpenCV."
            ),
            is_simulated=True,
        )
