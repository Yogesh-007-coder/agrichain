from dataclasses import dataclass

from app.adapters.demo import (
    DemoAuthAdapter,
    DemoGradingAdapter,
    DemoNotificationAdapter,
    DemoPaymentAdapter,
    DemoPriceAdapter,
    DemoWeatherAdapter,
)
from app.adapters.interfaces import (
    AuthAdapter,
    GradingAdapter,
    NotificationAdapter,
    PaymentAdapter,
    PriceAdapter,
    WeatherAdapter,
)
from app.adapters.real import (
    RealAuthAdapter,
    RealGradingAdapter,
    RealNotificationAdapter,
    RealPaymentAdapter,
    RealPriceAdapter,
    RealWeatherAdapter,
)
from app.config import DEMO_MODE


@dataclass(frozen=True)
class AdapterSet:
    auth: AuthAdapter
    payments: PaymentAdapter
    prices: PriceAdapter
    weather: WeatherAdapter
    notifications: NotificationAdapter
    grading: GradingAdapter


def create_adapters(demo_mode: bool | None = None) -> AdapterSet:
    use_demo = DEMO_MODE if demo_mode is None else demo_mode
    adapter_types = (
        (
            DemoAuthAdapter,
            DemoPaymentAdapter,
            DemoPriceAdapter,
            DemoWeatherAdapter,
            DemoNotificationAdapter,
            DemoGradingAdapter,
        )
        if use_demo
        else (
            RealAuthAdapter,
            RealPaymentAdapter,
            RealPriceAdapter,
            RealWeatherAdapter,
            RealNotificationAdapter,
            RealGradingAdapter,
        )
    )
    auth, payments, prices, weather, notifications, grading = (
        adapter_type() for adapter_type in adapter_types
    )
    return AdapterSet(auth, payments, prices, weather, notifications, grading)
