from dataclasses import dataclass
from datetime import datetime
from typing import Protocol


@dataclass(frozen=True)
class LoginResult:
    user_id: int | None
    role: str
    display_name: str
    access_token: str
    is_demo: bool


@dataclass(frozen=True)
class EscrowResult:
    status: str
    reference: str
    amount: float
    occurred_at: datetime


@dataclass(frozen=True)
class CropPrice:
    crop: str
    market: str
    district: str
    min_price: float
    modal_price: float
    max_price: float
    observed_on: str


@dataclass(frozen=True)
class WeatherHazard:
    route: str
    village: str
    hazard: str
    severity: str
    message: str


@dataclass(frozen=True)
class GradeResult:
    grade: str
    score: int
    breakdown: dict[str, int]
    explanation: str
    is_simulated: bool


class AuthAdapter(Protocol):
    def login(self, role: str, user_id: int, display_name: str) -> LoginResult: ...


class PaymentAdapter(Protocol):
    def hold_escrow(self, order_id: int, amount: float) -> EscrowResult: ...
    def release_escrow(self, reference: str) -> EscrowResult: ...


class PriceAdapter(Protocol):
    def get_prices(self) -> list[CropPrice]: ...


class WeatherAdapter(Protocol):
    def get_hazards(self, route: str) -> list[WeatherHazard]: ...


class NotificationAdapter(Protocol):
    def deliver(self, user_id: int, title: str, message: str, category: str) -> dict: ...


class GradingAdapter(Protocol):
    def grade(self, image_bytes: bytes) -> GradeResult: ...
