from dataclasses import dataclass
from math import asin, cos, radians, sin, sqrt
from typing import Iterable


@dataclass(frozen=True)
class MarketNet:
    market: str
    price_per_kg: float
    transport_cost_per_km: float
    distance_km: float
    net_per_kg: float


@dataclass(frozen=True)
class FarmShare:
    farmer_id: int
    distance_km: float
    quantity_kg: float


def calculate_net_per_kg(
    market_price: float, transport_cost_per_km: float, distance_km: float
) -> float:
    if market_price < 0 or transport_cost_per_km < 0 or distance_km < 0:
        raise ValueError("Price, transport cost, and distance cannot be negative.")
    return market_price - transport_cost_per_km * distance_km


def rank_markets(markets: Iterable[dict]) -> list[MarketNet]:
    ranked = []
    for market in markets:
        price = float(market["price_per_kg"])
        cost = float(market["transport_cost_per_km"])
        distance = float(market["distance_km"])
        ranked.append(
            MarketNet(
                market=str(market["market"]),
                price_per_kg=price,
                transport_cost_per_km=cost,
                distance_km=distance,
                net_per_kg=calculate_net_per_kg(price, cost, distance),
            )
        )
    return sorted(ranked, key=lambda item: item.net_per_kg, reverse=True)


def distance_km(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    """Return great-circle distance between two GPS points."""
    earth_radius_km = 6371.0
    lat_delta = radians(lat2 - lat1)
    lon_delta = radians(lon2 - lon1)
    haversine = (
        sin(lat_delta / 2) ** 2
        + cos(radians(lat1)) * cos(radians(lat2)) * sin(lon_delta / 2) ** 2
    )
    return 2 * earth_radius_km * asin(sqrt(haversine))


def pool_harvest(
    *,
    demand_crop: str,
    demand_quantity_kg: float,
    demand_latitude: float,
    demand_longitude: float,
    farmers: Iterable[dict],
    max_distance_km: float = 30,
    min_farmers: int = 3,
    max_farmers: int = 5,
) -> list[FarmShare]:
    """Pick nearby same-crop farmers and allocate enough quantity to fulfil demand."""
    if demand_quantity_kg <= 0 or max_distance_km < 0:
        raise ValueError("Demand quantity must be positive and radius cannot be negative.")
    if min_farmers < 1 or max_farmers < min_farmers:
        raise ValueError("Farmer limits must satisfy 1 <= min_farmers <= max_farmers.")

    candidates = []
    for farmer in farmers:
        quantity = float(farmer["available_kg"])
        if farmer["crop"].casefold() != demand_crop.casefold() or quantity <= 0:
            continue
        distance = distance_km(
            demand_latitude,
            demand_longitude,
            float(farmer["latitude"]),
            float(farmer["longitude"]),
        )
        if distance <= max_distance_km:
            candidates.append((distance, int(farmer["id"]), quantity))
    candidates.sort(key=lambda candidate: candidate[0])

    selected = []
    available = 0.0
    for candidate in candidates[:max_farmers]:
        selected.append(candidate)
        available += candidate[2]
        if len(selected) >= min_farmers and available >= demand_quantity_kg:
            break
    if len(selected) < min_farmers or available < demand_quantity_kg:
        raise ValueError("Not enough nearby farmers or produce to meet this demand.")

    remaining = demand_quantity_kg
    shares = []
    for distance, farmer_id, quantity in selected:
        share = min(quantity, remaining)
        if share > 0:
            shares.append(
                FarmShare(
                    farmer_id=farmer_id,
                    distance_km=round(distance, 2),
                    quantity_kg=round(share, 2),
                )
            )
            remaining -= share
        if remaining <= 0:
            break
    return shares
