from datetime import date, datetime, timedelta

from sqlalchemy import select

from app.database import Base, SessionLocal, engine
from app.models import (
    Batch,
    Bid,
    Commitment,
    Demand,
    GroupBuy,
    LedgerEntry,
    Load,
    Notification,
    Order,
    Payment,
    PriceSnapshot,
    StandingOrder,
    StorageHub,
    StorageBooking,
    TraceEvent,
    TransportVehicle,
    TrustRecord,
    User,
    WeatherAlert,
)

VILLAGES = [
    ("Sulur", 11.024, 77.126),
    ("Annur", 11.232, 77.105),
    ("Palladam", 10.994, 77.286),
]
FARMER_NAMES = [
    "M. Kavitha", "R. Murugan", "P. Selvi", "N. Arumugam",
    "K. Lakshmi", "S. Ramesh", "T. Meena", "V. Palanisamy",
    "A. Jayanthi", "D. Kumar", "C. Valli", "G. Senthil",
]
CROPS = ["Tomato", "Onion", "Brinjal", "Banana", "Rice"]
SOCIETIES = [
    "Kongu Farmers Society", "Coimbatore Fresh Collective",
    "Annur Growers Union", "Palladam Farm Hub",
]
TRANSPORTERS = [
    "S. Karthik", "A. Prabhu", "M. Dinesh", "R. Gopal",
]


def add_user(db, name, role, phone, village=None, latitude=None, longitude=None):
    user = db.scalar(select(User).where(User.phone == phone))
    if user:
        return user
    user = User(
        name=name,
        role=role,
        phone=phone,
        village=village,
        latitude=latitude,
        longitude=longitude,
        verified=True,
        trust_score=92,
    )
    db.add(user)
    db.flush()
    return user


def seed_database():
    Base.metadata.create_all(bind=engine)
    with SessionLocal() as db:
        farmers = []
        for index, name in enumerate(FARMER_NAMES):
            village, latitude, longitude = VILLAGES[index % len(VILLAGES)]
            farmers.append(
                add_user(
                    db,
                    name,
                    "farmer",
                    f"+919000000{index + 1:02d}",
                    village,
                    latitude + (index % 4) * 0.002,
                    longitude + (index % 3) * 0.002,
                )
            )
        societies = [
            add_user(db, name, "society", f"+919100000{index + 1:02d}", VILLAGES[index % 3][0])
            for index, name in enumerate(SOCIETIES)
        ]
        transporters = [
            add_user(db, name, "transporter", f"+919200000{index + 1:02d}")
            for index, name in enumerate(TRANSPORTERS)
        ]
        if not db.scalar(select(TransportVehicle.id).limit(1)):
            db.add_all(
                [
                    TransportVehicle(
                        transporter_id=user.id,
                        registration_number=f"TN 37 BK {2184 + index}",
                        capacity_kg=1500 + index * 250,
                        vehicle_type="Mini truck",
                        return_trip_available=index % 2 == 0,
                        usual_route="Sulur-Coimbatore" if index % 2 == 0 else "Annur-Tiruppur",
                    )
                    for index, user in enumerate(transporters)
                ]
            )
        consumers = [
            add_user(db, "Ananya Raman", "consumer", "+919300000001", "Coimbatore"),
            add_user(db, "Vijay Kumar", "consumer", "+919300000002", "Tiruppur"),
        ]

        if not db.scalar(select(PriceSnapshot.id).limit(1)):
            markets = [
                ("Tomato", "MGR Market, Coimbatore", "Coimbatore", 24, 31, 38),
                ("Onion", "Annur Uzhavar Sandhai", "Coimbatore", 28, 35, 42),
                ("Brinjal", "Sulur Market", "Coimbatore", 32, 39, 46),
                ("Banana", "Palladam Market", "Tiruppur", 19, 24, 30),
                ("Rice", "Tiruppur Regulated Market", "Tiruppur", 42, 48, 55),
            ]
            db.add_all(
                PriceSnapshot(
                    crop=crop,
                    market=market,
                    district=district,
                    min_price=low,
                    modal_price=modal,
                    max_price=high,
                    observed_on=date.today(),
                )
                for crop, market, district, low, modal, high in markets
            )
        if not db.scalar(select(StorageHub.id).limit(1)):
            db.add_all(
                [
                    StorageHub(
                        name="Kongu Cold Hub",
                        village="Sulur",
                        capacity_kg=40000,
                        booked_kg=18000,
                        fee_per_kg_day=1.8,
                        latitude=11.024,
                        longitude=77.126,
                    ),
                    StorageHub(
                        name="GreenVault Storage",
                        village="Palladam",
                        capacity_kg=50000,
                        booked_kg=31000,
                        fee_per_kg_day=1.5,
                        latitude=10.994,
                        longitude=77.286,
                    ),
                ]
            )
        db.flush()

        batches = []
        if not db.scalar(select(Batch.id).limit(1)):
            for index, farmer in enumerate(farmers[:6]):
                crop = CROPS[index % len(CROPS)]
                batch = Batch(
                    public_id=f"ACB-{1048 + index}",
                    farmer_id=farmer.id,
                    crop=crop,
                    variety=["Sivam", "Local", "Ujjala", "Poovan", "Ponni"][index % 5],
                    quantity_kg=280 + index * 70,
                    harvest_date=date.today() - timedelta(days=index % 3),
                    farming_method=["organic", "chemical_free", "conventional"][index % 3],
                    village=farmer.village or "Sulur",
                    latitude=farmer.latitude,
                    longitude=farmer.longitude,
                    indicative_grade=["A", "A", "B", "A", "B", "C"][index],
                    indicative_grade_score=[92, 89, 78, 91, 77, 62][index],
                    grade_breakdown={
                        "colour": 80 + index,
                        "size_uniformity": 78 + index,
                        "blemish_ratio": 76 + index,
                    },
                    grade_explanation="Demo seed score; actual image-based grading is planned for Phase 2.",
                    manual_grade=None,
                    freshness_score=96 - index * 3,
                    qr_payload=f"/trace/ACB-{1048 + index}",
                    status=["available", "in_transit", "available"][index % 3],
                )
                db.add(batch)
                batches.append(batch)
            db.flush()

        if not db.scalar(select(Demand.id).limit(1)):
            for index, society in enumerate(societies):
                village, latitude, longitude = VILLAGES[index % 3]
                demand = Demand(
                    society_id=society.id,
                    crop=CROPS[index],
                    quantity_kg=900 + index * 100,
                    target_price_per_kg=30 + index * 4,
                    delivery_village=village,
                    latitude=latitude,
                    longitude=longitude,
                    due_date=date.today() + timedelta(days=index + 2),
                    recurring_weekly=index == 0,
                    status="open",
                )
                db.add(demand)
                db.flush()
                for farmer in farmers[index * 3 : index * 3 + 3]:
                    db.add(
                        Commitment(
                            demand_id=demand.id,
                            farmer_id=farmer.id,
                            quantity_kg=100,
                            status="locked",
                        )
                    )
                    db.add(
                        Bid(
                            demand_id=demand.id,
                            farmer_id=farmer.id,
                            quantity_kg=100,
                            price_per_kg=30 + index,
                            status="submitted",
                        )
                    )
        if not db.scalar(select(Order.id).limit(1)):
            order_statuses = ["placed", "held", "released", "disputed", "delivered", "cancelled"]
            for index, status in enumerate(order_statuses):
                quantity_kg = 100 + index * 25
                price_per_kg = 30 + index * 2
                order_total = quantity_kg * price_per_kg
                order = Order(
                    public_id=f"ACO-{2001 + index}",
                    buyer_id=societies[index % len(societies)].id,
                    farmer_id=farmers[index].id,
                    batch_id=batches[index % len(batches)].id if batches else None,
                    crop=CROPS[index % len(CROPS)],
                    quantity_kg=quantity_kg,
                    price_per_kg=price_per_kg,
                    farmer_share=order_total * 0.75,
                    transporter_share=order_total * 0.10,
                    hub_retailer_share=order_total * 0.15,
                    status=status,
                    created_at=datetime.utcnow() - timedelta(days=index * 3),
                )
                db.add(order)
                db.flush()
                payment_status = "released" if status in {"released", "delivered"} else "held"
                db.add(
                    Payment(
                        order_id=order.id,
                        amount=order_total,
                        status=payment_status,
                        adapter_reference=f"DEMO-ESCROW-{order.public_id}",
                        held_at=order.created_at,
                        released_at=order.created_at + timedelta(hours=4)
                        if payment_status == "released"
                        else None,
                    )
                )
        if not db.scalar(select(LedgerEntry.id).limit(1)):
            for month_offset in range(3):
                sold_at = datetime.utcnow() - timedelta(days=30 * month_offset)
                for index, farmer in enumerate(farmers[:6]):
                    quantity = 220 + 15 * index + 10 * month_offset
                    gross = quantity * (31 + index)
                    db.add(
                        LedgerEntry(
                            farmer_id=farmer.id,
                            crop=CROPS[index % len(CROPS)],
                            sold_kg=quantity,
                            gross_revenue=gross,
                            transport_deduction=quantity * 2.2,
                            payout_status="pending" if month_offset == 0 and index == 0 else "released",
                            sold_at=sold_at,
                        )
                    )
        if not db.scalar(select(Load.id).limit(1)):
            for index in range(4):
                db.add(
                    Load(
                        public_id=f"LD-{2041 + index}",
                        posted_by_id=farmers[index].id,
                        transporter_id=transporters[index].id if index < 2 else None,
                        crop=CROPS[index % len(CROPS)],
                        quantity_kg=820 + index * 140,
                        origin_village=VILLAGES[index % 3][0],
                        destination=["Coimbatore", "Tiruppur", "Erode", "Coimbatore"][index],
                        distance_km=28 + index * 14,
                        offered_fee=2450 + index * 700,
                        route_group="Sulur-Coimbatore" if index in (0, 3) else None,
                        status=["accepted", "in_transit", "open", "delivered"][index],
                    )
                )
        if not db.scalar(select(WeatherAlert.id).limit(1)):
            db.add(
                WeatherAlert(
                    route="Sulur-Coimbatore",
                    village="Sulur",
                    hazard="Heavy rain",
                    severity="moderate",
                    message="Demo alert: allow extra travel time and protect produce from rain.",
                )
            )
        if not db.scalar(select(GroupBuy.id).limit(1)):
            db.add(
                GroupBuy(
                    title="Weekly Kongu Farm Box",
                    crop="Seasonal vegetables",
                    quantity_kg=5,
                    price_per_box=499,
                    boxes_available=80,
                    boxes_joined=32,
                    society_id=societies[0].id,
                    delivery_date=date.today() + timedelta(days=5),
                    status="open",
                )
            )
        if not db.scalar(select(StandingOrder.id).limit(1)):
            db.add(
                StandingOrder(
                    buyer_id=societies[0].id,
                    farmer_id=farmers[0].id,
                    crop="Tomato",
                    quantity_kg=80,
                    price_per_kg=31,
                    weekday=2,
                    status="active",
                    next_delivery=date.today() + timedelta(days=2),
                )
            )
        if not db.scalar(select(StorageBooking.id).limit(1)):
            hub = db.scalar(select(StorageHub).order_by(StorageHub.id))
            db.add(
                StorageBooking(
                    hub_id=hub.id,
                    user_id=farmers[0].id,
                    quantity_kg=250,
                    slot_start=datetime.combine(date.today() + timedelta(days=1), datetime.min.time()),
                    slot_end=datetime.combine(date.today() + timedelta(days=1), datetime.min.time())
                    + timedelta(hours=2),
                    fee_total=450,
                    status="booked",
                )
            )
        if not db.scalar(select(Notification.id).limit(1)):
            db.add_all(
                [
                    Notification(
                        user_id=farmers[0].id,
                        title="Tomato price is up 8.2%",
                        message="Coimbatore modal price is now ₹31/kg.",
                        category="price",
                        created_at=datetime.utcnow() - timedelta(minutes=8),
                    ),
                    Notification(
                        user_id=farmers[0].id,
                        title="Payment released",
                        message="₹18,240 for batch ACB-1048.",
                        category="payment",
                        created_at=datetime.utcnow() - timedelta(hours=1),
                    ),
                ]
            )
        if not db.scalar(select(TrustRecord.id).limit(1)):
            for user in farmers + societies + transporters:
                for metric, score in (
                    ("grade_accuracy", user.trust_score),
                    ("weight_honesty", max(80, user.trust_score - 2)),
                    ("payment_punctuality", min(99, user.trust_score + 1)),
                ):
                    db.add(
                        TrustRecord(
                            user_id=user.id,
                            metric=metric,
                            score=score,
                            sample_count=12,
                        )
                    )
        db.flush()
        if not db.scalar(select(TraceEvent.id).limit(1)) and batches:
            for batch in batches[:3]:
                db.add_all(
                    [
                        TraceEvent(
                            batch_id=batch.id,
                            event_type="harvested",
                            title="Harvested at the farm",
                            location=batch.village,
                            details=f"{batch.crop} harvested and recorded by its grower.",
                            occurred_at=datetime.combine(batch.harvest_date, datetime.min.time()),
                        ),
                        TraceEvent(
                            batch_id=batch.id,
                            event_type="quality_checked",
                            title="Quality checked",
                            location=batch.village,
                            details=f"Indicative Grade {batch.indicative_grade} recorded.",
                        ),
                    ]
                )
        db.commit()
    return {
        "farmers": len(farmers),
        "societies": len(societies),
        "transporters": len(transporters),
        "cold_hubs": 2,
        "consumers": len(consumers),
    }


if __name__ == "__main__":
    print(seed_database())
