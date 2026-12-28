import pytest


@pytest.fixture
def order(welcome):
    """An order of one Ameglian Major Cow, for ₭35.00."""
    menu = welcome.start_order()
    menu.add_dish("Ameglian Major Cow")
    return menu.view_order()


def test_unknown_coupon_is_rejected(order):
    order.apply_coupon("ZAPHOD")

    assert order.has_coupon_error()
    assert order.total() == "₭35.00"


def test_marvin_coupon_takes_20_off(order):
    order.apply_coupon("MARVIN")

    assert order.discount("MARVIN") == "-₭20.00"
    assert order.total() == "₭15.00"
