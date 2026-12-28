MARTINI = "Dark Matter Martini"
AGE_CHECK = "You must be 18 or older to order a Dark Matter Martini"


def test_menu_ends_with_the_shipping_note(welcome):
    menu = welcome.start_order()

    note = menu.scroll_to_shipping_note()
    assert note.is_displayed()


def test_martini_is_added_after_the_age_check(welcome):
    menu = welcome.start_order()
    dish = menu.open_dish(MARTINI)
    dish.add_to_order()

    alert = dish.age_check()
    assert alert.text == AGE_CHECK
    alert.accept()

    assert menu.order_summary() == "View Order, 1 items, ₭5.75"


def test_martini_is_not_added_when_the_age_check_is_cancelled(welcome):
    menu = welcome.start_order()
    dish = menu.open_dish(MARTINI)
    dish.add_to_order()

    dish.age_check().dismiss()

    assert dish.quantity() == 1
    assert not menu.has_order_bar()
