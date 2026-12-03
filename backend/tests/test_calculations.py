import pytest

from app.adapters.demo import DemoGradingAdapter
from app.domain.calculations import calculate_net_per_kg, pool_harvest, rank_markets


def test_profit_subtracts_distance_based_transport_and_ranks_markets():
    assert calculate_net_per_kg(31, 2, 10) == 11
    ranked = rank_markets(
        [
            {"market": "Near", "price_per_kg": 30, "transport_cost_per_km": 2, "distance_km": 4},
            {"market": "Far", "price_per_kg": 40, "transport_cost_per_km": 1, "distance_km": 20},
        ]
    )
    assert [market.market for market in ranked] == ["Near", "Far"]


def test_profit_rejects_negative_inputs():
    with pytest.raises(ValueError):
        calculate_net_per_kg(20, 2, -1)


def test_pooling_selects_nearby_same_crop_farmers_and_fulfils_demand():
    farmers = [
        {"id": 1, "crop": "Tomato", "available_kg": 40, "latitude": 11.0, "longitude": 77.0},
        {"id": 2, "crop": "tomato", "available_kg": 40, "latitude": 11.001, "longitude": 77.0},
        {"id": 3, "crop": "Tomato", "available_kg": 40, "latitude": 11.002, "longitude": 77.0},
        {"id": 4, "crop": "Onion", "available_kg": 100, "latitude": 11.0, "longitude": 77.0},
    ]
    shares = pool_harvest(
        demand_crop="Tomato",
        demand_quantity_kg=100,
        demand_latitude=11.0,
        demand_longitude=77.0,
        farmers=farmers,
        max_distance_km=5,
    )
    assert len(shares) == 3
    assert sum(share.quantity_kg for share in shares) == 100
    assert {share.farmer_id for share in shares} == {1, 2, 3}


def test_pooling_errors_when_minimum_nearby_farmers_are_not_available():
    with pytest.raises(ValueError, match="Not enough nearby farmers"):
        pool_harvest(
            demand_crop="Rice",
            demand_quantity_kg=100,
            demand_latitude=11.0,
            demand_longitude=77.0,
            farmers=[
                {"id": 1, "crop": "Rice", "available_kg": 200, "latitude": 11.0, "longitude": 77.0}
            ],
        )


def test_phase_one_grading_adapter_is_explicitly_a_placeholder():
    result = DemoGradingAdapter().grade(b"sample image")
    assert result.grade == "B"
    assert result.is_simulated is True
    assert "Phase 2" in result.explanation
