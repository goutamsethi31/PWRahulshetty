Feature: Ecommerce validation

@Regression
Scenario: Placing the order
 Given  a login to Ecommerce application with "goutamsethi9583@gmail.com" and password "12345"
    When  Add "ZARA COAT 3" to cart
    Then  Verify "ZARA COAT 3" is displayed in the cart
    When  Enter valid details and place the Order
    Then  Verify order in the present in the OrderHistory



    @Validation
Scenario Outline: Scenario Outline name: Placing the order
 Given  a login to Ecommerce2 application with "<username>" and password "<password>"
 Then Verify Error message is displayed

 Examples: 

    | username | password |
    | goutamsethi9583@gmail.com | 12345 |
    | goutamsetfdfdfhi9583@gmail.com | 1234567890 |

   