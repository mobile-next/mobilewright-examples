from pages.welcome_page import WelcomePage


def test_order_a_meal_and_get_it_delivered(driver, welcome):
    menu = welcome.start_order()
    menu.add_dish("Ameglian Major Cow")
    menu.add_dish("Coffee")
    assert menu.order_summary() == "View Order, 2 items, ₭39.50"

    order = menu.view_order()
    assert order.total() == "₭39.50"

    delivery = order.place_order()
    assert delivery.message() == "Your Ameglian Major Cow is on its way!"
    assert delivery.has_countdown()

    delivery.close()
    WelcomePage(driver).wait_until_loaded()


def test_new_order_starts_with_an_empty_cart(welcome):
    menu = welcome.start_order()
    assert not menu.has_order_bar()

    order = menu.open_cart()
    assert order.is_empty()


def test_order_is_kept_while_the_app_is_in_the_background(driver, welcome):
    menu = welcome.start_order()
    menu.add_dish("Green Salad")

    driver.background_app(3)

    assert menu.order_summary() == "View Order, 1 items, ₭22.00"
