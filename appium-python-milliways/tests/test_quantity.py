def test_quantity_does_not_go_below_one(welcome):
    dish = welcome.start_order().open_dish("Quantum Shrimp Cascade")
    assert dish.quantity() == 1

    dish.decrease()
    assert dish.quantity() == 1


def test_quantity_multiplies_the_price(welcome):
    menu = welcome.start_order()
    menu.add_dish("Quantum Shrimp Cascade", quantity=3)
    assert menu.order_summary() == "View Order, 3 items, ₭114.00"

    order = menu.view_order()
    assert order.has_line("3 × ₭38.00")
    assert order.total() == "₭114.00"
